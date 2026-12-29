import java.io.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.concurrent.locks.*;

interface Filter {
    boolean accepts(String name, int price);
}

interface Rule {
    int next(String name, int price);
}

class Catalogue {
    private final ReadWriteLock lock = new ReentrantReadWriteLock();
    private SortedMap<String, Integer> prices = new TreeMap<>();

    int price(String name) {
        lock.readLock().lock();
        try {
            return prices.getOrDefault(name, -1);
        } finally {
            lock.readLock().unlock();
        }
    }

    int put(String name, int price) {
        lock.writeLock().lock();
        try {
            Integer old = prices.put(name, price);
            return old == null ? -1 : old;
        } finally {
            lock.writeLock().unlock();
        }
    }

    int priceOr(String name, int first) {
        int known = price(name);
        if (known != -1) return known;
        lock.writeLock().lock();
        try {
            prices.putIfAbsent(name, first);
            return prices.get(name);
        } finally {
            lock.writeLock().unlock();
        }
    }

    List<String> find(Filter filter) {
        lock.readLock().lock();
        try {
            List<String> found = new ArrayList<>();
            prices.forEach((name, price) -> {
                if (filter.accepts(name, price)) found.add(name);
            });
            return found;
        } finally {
            lock.readLock().unlock();
        }
    }

    boolean reprice(Rule rule) {
        lock.writeLock().lock();
        try {
            SortedMap<String, Integer> next = new TreeMap<>();
            for (Map.Entry<String, Integer> item : prices.entrySet()) {
                int price = rule.next(item.getKey(), item.getValue());
                if (price < 1) return false;
                next.put(item.getKey(), price);
            }
            prices = next;
            return true;
        } finally {
            lock.writeLock().unlock();
        }
    }

    SortedMap<String, Integer> snapshot() {
        lock.readLock().lock();
        try {
            return Collections.unmodifiableSortedMap(prices);
        } finally {
            lock.readLock().unlock();
        }
    }
}

// ---- The program around your classes. ----
public class Main {
    static final StringBuffer OUT = new StringBuffer();
    static long patience = 1500;
    static volatile long began = System.nanoTime();

    static void stop(String why) {
        System.out.println(OUT + why);
        System.out.flush();
        Runtime.getRuntime().halt(0);
    }

    static void sleep(long nanos) { LockSupport.parkNanos(nanos); }

    // Starts the thread and waits until it has ended or waits for a lock.
    static void startAndSettle(Thread t) {
        if (t.getState() != Thread.State.NEW) return;
        t.start();
        long end = System.nanoTime() + 300_000_000L;
        for (int calm = 0; calm < 3 && System.nanoTime() < end; sleep(200_000)) {
            calm = t.getState() == Thread.State.RUNNABLE ? 0 : calm + 1;
        }
    }

    static void finish(Thread t) throws InterruptedException {
        if (t.getState() == Thread.State.NEW) t.start();
        t.join();
    }

    static String show(Map<String, Integer> items) {
        StringJoiner all = new StringJoiner(" ");
        all.setEmptyValue("-");
        items.forEach((name, price) -> all.add(name + ":" + price));
        return all.toString();
    }

    static String word(boolean yes) { return yes ? "yes" : "no"; }

    static Rule adding(int x) { return (name, price) -> price + x > 1000 ? 0 : price + x; }

    /** The rule, and the thread started when it comes to the last item. */
    static Rule atLast(Catalogue shop, Rule rule, Runnable then) {
        int size = shop.snapshot().size();
        int[] asked = {0};
        return (name, price) -> {
            if (++asked[0] == size) then.run();
            return rule.next(name, price);
        };
    }

    static String together(Catalogue shop, int k) throws InterruptedException {
        if (shop.snapshot().isEmpty()) return "empty";
        CountDownLatch bell = new CountDownLatch(k);
        AtomicInteger all = new AtomicInteger();
        List<Thread> crowd = new ArrayList<>();
        for (int i = 0; i < k; i++) {
            boolean[] rang = {false};
            crowd.add(new Thread(() -> shop.find((name, price) -> {
                if (rang[0]) return true;
                rang[0] = true;
                bell.countDown();
                try {
                    if (bell.await(patience, TimeUnit.MILLISECONDS)) all.incrementAndGet();
                } catch (InterruptedException e) {
                    throw new IllegalStateException(e);
                }
                return true;
            })));
        }
        for (Thread t : crowd) t.start();
        for (Thread t : crowd) t.join();
        if (all.get() == k) return "together";
        patience = 1;
        return "in turn";
    }

    static String mid(Catalogue shop, int x) throws InterruptedException {
        Map<String, Integer> old = shop.snapshot(), seen = new TreeMap<>();
        Thread reader = new Thread(() -> shop.find((name, price) -> seen.put(name, price) == null));
        boolean done = shop.reprice(atLast(shop, adding(x), () -> startAndSettle(reader)));
        finish(reader);
        boolean whole = seen.equals(old) || seen.equals(shop.snapshot());
        return (whole ? "whole " : "torn ") + word(done);
    }

    static String clash(Catalogue shop, String n, int p) throws InterruptedException {
        int[] got = {0};
        Thread putter = new Thread(() -> got[0] = shop.put(n, p));
        boolean done = shop.reprice(atLast(shop, adding(1), () -> startAndSettle(putter)));
        finish(putter);
        return word(done) + " " + got[0];
    }

    static String hold(Catalogue shop, String n, int p) throws InterruptedException {
        int[] got = {0};
        Thread putter = new Thread(() -> got[0] = shop.put(n, p));
        Map<String, Integer> seen = new LinkedHashMap<>();
        shop.find((name, price) -> {
            startAndSettle(putter);
            return seen.put(name, price) == null;
        });
        finish(putter);
        return show(seen) + " " + got[0];
    }

    static String answer(Catalogue shop, String[] a) throws InterruptedException {
        int last = a.length > 1 && a[a.length - 1].matches("\\d+") ? Integer.parseInt(a[a.length - 1]) : 0;
        switch (a[0]) {
            case "put": return "" + shop.put(a[1], last);
            case "price": return "" + shop.price(a[1]);
            case "or": return "" + shop.priceOr(a[1], last);
            case "under":
                List<String> found = shop.find((name, price) -> price <= last);
                return found.isEmpty() ? "-" : String.join(" ", found);
            case "up": return word(shop.reprice(adding(last)));
            case "wipe":
                try {
                    shop.snapshot().clear();
                } catch (UnsupportedOperationException e) {
                    // a snapshot that refuses changes is fine
                }
                return "" + shop.find((name, price) -> true).size();
            case "break":
                try {
                    return word(shop.reprice(atLast(shop, (name, price) -> price, () -> {
                        throw new IllegalStateException("the rule broke");
                    })));
                } catch (IllegalStateException e) {
                    return "broken";
                }
            case "together": return together(shop, last);
            case "mid": return mid(shop, last);
            case "clash": return clash(shop, a[1], last);
            default: return hold(shop, a[1], last);
        }
    }

    public static void main(String[] args) throws Exception {
        Thread watch = new Thread(() -> {
            while (System.nanoTime() - began < 2_500_000_000L) sleep(20_000_000);
            stop("STUCK");
        });
        watch.setDaemon(true);
        watch.start();
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        Catalogue shop = new Catalogue();
        SortedMap<String, Integer> kept = new TreeMap<>();
        for (int q = Integer.parseInt(in.readLine().trim()); q > 0; q--) {
            began = System.nanoTime();
            String[] a = in.readLine().trim().split(" ");
            if (a[0].equals("snap")) kept = shop.snapshot();
            else OUT.append(a[0].equals("old") ? show(kept) : answer(shop, a)).append('\n');
        }
        System.out.print(OUT);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
