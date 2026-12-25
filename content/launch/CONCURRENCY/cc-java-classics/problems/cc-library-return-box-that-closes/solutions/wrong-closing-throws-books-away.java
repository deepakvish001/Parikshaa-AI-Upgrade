import java.io.*;
import java.util.*;
import java.util.concurrent.ConcurrentLinkedQueue;
import java.util.concurrent.atomic.AtomicInteger;

class ReturnBox {
    private final int cap;
    private final ArrayDeque<Integer> books = new ArrayDeque<>();
    private boolean closed;

    ReturnBox(int cap) {
        this.cap = cap;
    }

    synchronized boolean put(int book) throws InterruptedException {
        while (!closed && books.size() == cap) wait();
        if (closed) return false;
        books.addLast(book);
        notifyAll();
        return true;
    }

    synchronized int take() throws InterruptedException {
        while (!closed && books.isEmpty()) wait();
        if (closed || books.isEmpty()) return -1;
        int book = books.removeFirst();
        notifyAll();
        return book;
    }

    synchronized void close() {
        closed = true;
        notifyAll();
    }

    synchronized int size() {
        return books.size();
    }
}

public class Main {
    static final ConcurrentLinkedQueue<String> events = new ConcurrentLinkedQueue<>();
    static final AtomicInteger finished = new AtomicInteger();

    static void stuck() {
        System.out.println("STUCK");
        System.out.flush();
        Runtime.getRuntime().halt(0);
    }

    static void pause() {
        try {
            Thread.sleep(1);
        } catch (InterruptedException e) {
            throw new RuntimeException(e);
        }
    }

    static boolean asleep(Thread t) {
        Thread.State s = t.getState();
        return s != Thread.State.NEW && s != Thread.State.RUNNABLE;
    }

    public static void main(String[] args) throws Exception {
        In in = new In();
        int cap = in.nextInt(), q = in.nextInt();
        ReturnBox box = new ReturnBox(cap);
        int held = 0, givers = 0, takers = 0, expected = 0;
        boolean closed = false;
        List<Thread> threads = new ArrayList<>();
        StringBuilder out = new StringBuilder();
        for (int step = 0; step <= q; step++) {
            char cmd = step == q ? 'C' : in.next().charAt(0);
            Thread t;
            boolean blocks = false;
            if (cmd == 'P') {
                int x = in.nextInt();
                if (closed) expected++;
                else if (takers > 0) {
                    takers--;
                    expected += 2;
                } else if (held < cap) {
                    held++;
                    expected++;
                } else {
                    givers++;
                    blocks = true;
                }
                t = new Thread(() -> {
                    String word = "crash " + x;
                    try {
                        word = (box.put(x) ? "in " : "no ") + x;
                    } catch (Exception e) {
                    }
                    events.add(word);
                    finished.incrementAndGet();
                });
            } else if (cmd == 'T') {
                if (held > 0) {
                    expected++;
                    if (givers > 0) {
                        givers--;
                        expected++;
                    } else held--;
                } else if (closed) expected++;
                else {
                    takers++;
                    blocks = true;
                }
                t = new Thread(() -> {
                    String word = "crash";
                    try {
                        int got = box.take();
                        word = got == -1 ? "end" : "got " + got;
                    } catch (Exception e) {
                    }
                    events.add(word);
                    finished.incrementAndGet();
                });
            } else {
                closed = true;
                expected += 1 + givers + takers;
                givers = 0;
                takers = 0;
                t = new Thread(() -> {
                    String word = "closed";
                    try {
                        box.close();
                    } catch (Exception e) {
                        word = "crash";
                    }
                    events.add(word);
                    finished.incrementAndGet();
                });
            }
            t.setDaemon(true);
            t.start();
            threads.add(t);
            long end = System.nanoTime() + 1_200_000_000L;
            while (finished.get() < expected) {
                if (System.nanoTime() > end) stuck();
                pause();
            }
            if (blocks) {
                int calm = 0;
                while (calm < 3 && t.isAlive()) {
                    if (System.nanoTime() > end) stuck();
                    pause();
                    calm = asleep(t) ? calm + 1 : 0;
                }
            }
            if (step == q) {
                for (Thread other : threads) {
                    other.join(300);
                    if (other.isAlive()) stuck();
                }
            }
            List<String> done = new ArrayList<>();
            for (String word = events.poll(); word != null; word = events.poll()) done.add(word);
            Collections.sort(done);
            int[] size = new int[1];
            Thread look = new Thread(() -> size[0] = box.size());
            look.setDaemon(true);
            look.start();
            look.join(1000);
            if (look.isAlive()) stuck();
            out.append(done.isEmpty() ? "waits" : String.join(", ", done)).append(" | ").append(size[0]).append('\n');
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
