import java.io.*;
import java.util.*;
import java.util.concurrent.ConcurrentLinkedDeque;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.locks.LockSupport;

interface Clock {
    long now();
}

interface Book {
    boolean isEmpty();
    long oldestTime();
    void dropOldest();
    void add(long time, int pages);
    int pages();
}

class PageLimiter {
    private final int limit;
    private final long window;
    private final Clock clock;
    private final Book book;

    PageLimiter(int limit, long window, Clock clock, Book book) {
        this.limit = limit;
        this.window = window;
        this.clock = clock;
        this.book = book;
    }

    boolean allow(int pages) {
        long now = clock.now();
        while (!book.isEmpty() && now - book.oldestTime() >= window) book.dropOldest();
        if (book.pages() + pages > limit) return false;
        synchronized (this) {
            book.add(now, pages);
        }
        return true;
    }
}

public class Main {
    static final class Burst {
        final Thread[] threads;
        final AtomicInteger started = new AtomicInteger();
        final Set<Thread> writing = java.util.concurrent.ConcurrentHashMap.newKeySet();
        volatile boolean open;

        Burst(int k) {
            threads = new Thread[k];
        }

        // Before the first write, wait until every other caller is here, is done, or is blocked.
        void meet() {
            writing.add(Thread.currentThread());
            long end = System.nanoTime() + 300_000_000L;
            int calm = 0;
            while (!open && System.nanoTime() < end && calm < 5) {
                boolean all = started.get() == threads.length;
                for (int i = 0; all && i < threads.length; i++) {
                    Thread t = threads[i];
                    Thread.State s = t.getState();
                    all = writing.contains(t) || s != Thread.State.RUNNABLE && s != Thread.State.NEW;
                }
                calm = all ? calm + 1 : 0;
                LockSupport.parkNanos(1_000_000L);
            }
            open = true;
        }
    }

    static final class Ledger implements Book {
        private final ConcurrentLinkedDeque<long[]> entries = new ConcurrentLinkedDeque<>();
        private final AtomicInteger sum = new AtomicInteger();
        volatile Burst burst;

        public boolean isEmpty() {
            return entries.isEmpty();
        }
        public long oldestTime() {
            long[] first = entries.peekFirst();
            return first == null ? Long.MAX_VALUE / 2 : first[0];
        }
        public void dropOldest() {
            long[] first = entries.pollFirst();
            if (first != null) sum.addAndGet(-(int) first[1]);
        }
        public void add(long time, int pages) {
            Burst b = burst;
            if (b != null) b.meet();
            entries.addLast(new long[] {time, pages});
            sum.addAndGet(pages);
        }
        public int pages() {
            return sum.get();
        }
    }

    static void stuck() {
        System.out.println("STUCK");
        System.out.flush();
        Runtime.getRuntime().halt(0);
    }

    public static void main(String[] args) throws Exception {
        In in = new In();
        int limit = in.nextInt();
        long window = in.nextLong();
        int q = in.nextInt();
        long[] time = new long[1];
        Ledger book = new Ledger();
        PageLimiter limiter = new PageLimiter(limit, window, () -> time[0], book);
        StringBuilder out = new StringBuilder();
        for (int step = 0; step < q; step++) {
            time[0] = in.nextLong();
            int pages = in.nextInt(), k = in.nextInt();
            Burst burst = new Burst(k);
            book.burst = k > 1 ? burst : null;
            AtomicInteger granted = new AtomicInteger();
            for (int i = 0; i < k; i++) {
                burst.threads[i] = new Thread(() -> {
                    burst.started.incrementAndGet();
                    if (limiter.allow(pages)) granted.incrementAndGet();
                });
                burst.threads[i].setDaemon(true);
            }
            for (Thread t : burst.threads) t.start();
            for (Thread t : burst.threads) {
                t.join(1500);
                if (t.isAlive()) stuck();
            }
            out.append(granted.get()).append(' ').append(book.pages()).append('\n');
        }
        System.out.print(out);
        System.out.flush();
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
