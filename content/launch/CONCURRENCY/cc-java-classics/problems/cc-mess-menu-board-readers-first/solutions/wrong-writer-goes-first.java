import java.io.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;

public class Main {
    static class MenuBoard {
        private int readers = 0;
        private int waitingReaders = 0;
        private boolean writing = false;
        private int waitingWriters = 0;

        synchronized void startRead() throws InterruptedException {
            waitingReaders++;
            while (writing || waitingWriters > 0) wait();
            waitingReaders--;
            readers++;
        }

        synchronized void endRead() {
            readers--;
            if (readers == 0) notifyAll();
        }

        synchronized void startWrite() throws InterruptedException {
            waitingWriters++;
            while (writing || readers > 0) wait();
            waitingWriters--;
            writing = true;
        }

        synchronized void endWrite() {
            writing = false;
            notifyAll();
        }
    }

    static final StringBuilder OUT = new StringBuilder();

    static void stuck() {
        System.out.print(OUT);
        System.out.println("STUCK");
        System.out.flush();
        Runtime.getRuntime().halt(0);
    }

    static void settle(List<Thread> all, BooleanSupplier reached) throws InterruptedException {
        long end = System.nanoTime() + 1_500_000_000L;
        int calm = 0;
        while (calm < 3) {
            boolean ok = reached.getAsBoolean();
            for (Thread t : all) {
                Thread.State s = t.getState();
                if (s == Thread.State.RUNNABLE || s == Thread.State.NEW) ok = false;
            }
            calm = ok ? calm + 1 : 0;
            if (System.nanoTime() > end) stuck();
            Thread.sleep(2);
        }
    }

    static class Person {
        Thread thread;
        final Semaphore leave = new Semaphore(0);
        volatile boolean inside;
    }

    public static void main(String[] args) throws Exception {
        In in = new In();
        int q = in.nextInt();
        MenuBoard board = new MenuBoard();
        List<Thread> all = new ArrayList<>();
        List<Person> readers = new ArrayList<>();
        List<Person> writers = new ArrayList<>();
        int r = 0, w = 0, wr = 0, ww = 0;
        AtomicInteger inR = new AtomicInteger(), inW = new AtomicInteger();
        for (int i = 0; i < q; i++) {
            String e = in.next();
            boolean writer = e.charAt(0) == 'W';
            Person gone = null;
            if (e.charAt(1) == '+') {
                Person p = new Person();
                AtomicInteger count = writer ? inW : inR;
                p.thread = new Thread(() -> {
                    try {
                        if (writer) board.startWrite();
                        else board.startRead();
                        count.incrementAndGet();
                        p.inside = true;
                        p.leave.acquire();
                        p.inside = false;
                        count.decrementAndGet();
                        if (writer) board.endWrite();
                        else board.endRead();
                    } catch (InterruptedException x) {
                        stuck();
                    }
                });
                p.thread.setDaemon(true);
                (writer ? writers : readers).add(p);
                all.add(p.thread);
                p.thread.start();
                if (!writer) {
                    if (w == 0) r++;
                    else wr++;
                } else {
                    if (r == 0 && w == 0 && wr == 0) w = 1;
                    else ww++;
                }
            } else {
                for (Person p : writer ? writers : readers) {
                    if (p.inside) {
                        gone = p;
                        break;
                    }
                }
                if (gone == null) stuck();
                (writer ? writers : readers).remove(gone);
                gone.leave.release();
                if (writer) w = 0;
                else r--;
                if (w == 0 && wr > 0) {
                    r += wr;
                    wr = 0;
                }
                if (r == 0 && w == 0 && wr == 0 && ww > 0) {
                    ww--;
                    w = 1;
                }
            }
            final int needR = r, needW = w;
            final Person left = gone;
            settle(all, () -> inR.get() >= needR && inW.get() >= needW && (left == null || !left.thread.isAlive()));
            int waitR = 0, waitW = 0;
            for (Person p : readers) if (!p.inside) waitR++;
            for (Person p : writers) if (!p.inside) waitW++;
            OUT.append(inR.get()).append(' ').append(inW.get()).append(' ').append(waitR).append(' ').append(waitW).append('\n');
        }
        System.out.print(OUT);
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
