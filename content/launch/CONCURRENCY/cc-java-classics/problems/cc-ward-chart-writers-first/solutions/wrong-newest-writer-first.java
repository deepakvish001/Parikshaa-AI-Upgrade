import java.io.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.locks.*;

public class Main {
    static class ChartLock {
        private int readers;
        private boolean writing;
        private final ArrayDeque<Object> writers = new ArrayDeque<>();

        synchronized void startRead() throws InterruptedException {
            while (writing || !writers.isEmpty()) wait();
            readers++;
        }

        synchronized void endRead() {
            readers--;
            if (readers == 0) notifyAll();
        }

        synchronized void startWrite() throws InterruptedException {
            Object ticket = new Object();
            writers.push(ticket);
            try {
                while (writing || readers > 0 || writers.peek() != ticket) wait();
                writing = true;
            } finally {
                writers.remove(ticket);
                notifyAll();
            }
        }

        synchronized void endWrite() {
            writing = false;
            notifyAll();
        }
    }

    static final class Person extends Thread {
        final ChartLock chart;
        final boolean writer;
        final Semaphore go = new Semaphore(0);
        volatile boolean inside, gone;

        Person(ChartLock chart, boolean writer) {
            this.chart = chart;
            this.writer = writer;
            setDaemon(true);
        }

        @Override
        public void run() {
            try {
                if (writer) chart.startWrite();
                else chart.startRead();
            } catch (InterruptedException e) {
                gone = true;
                return;
            }
            inside = true;
            go.acquireUninterruptibly();
            inside = false;
            if (writer) chart.endWrite();
            else chart.endRead();
            gone = true;
        }
    }

    static void settle(List<Person> people) throws InterruptedException {
        int calm = 0;
        String last = "";
        for (int poll = 0; poll < 600 && calm < 25; poll++) {
            Thread.sleep(1);
            StringBuilder now = new StringBuilder();
            boolean still = true;
            for (Person p : people) {
                Thread.State s = p.getState();
                if (s != Thread.State.WAITING && s != Thread.State.BLOCKED && s != Thread.State.TERMINATED) still = false;
                now.append(p.inside ? 'i' : 'o').append(s.ordinal());
            }
            String seen = now.toString();
            calm = still && seen.equals(last) ? calm + 1 : 0;
            last = seen;
        }
        if (calm < 25) {
            System.out.println("STUCK");
            System.out.flush();
            Runtime.getRuntime().halt(0);
        }
    }

    public static void main(String[] args) throws Exception {
        Thread dog = new Thread(() -> {
            try {
                Thread.sleep(3000);
            } catch (InterruptedException e) {
                return;
            }
            System.out.println("STUCK");
            System.out.flush();
            Runtime.getRuntime().halt(0);
        });
        dog.setDaemon(true);
        dog.start();
        In in = new In();
        int q = in.nextInt();
        ChartLock chart = new ChartLock();
        List<Person> people = new ArrayList<>();
        for (int e = 0; e < q; e++) {
            String kind = in.next();
            if (kind.equals("R") || kind.equals("W")) {
                Person p = new Person(chart, kind.equals("W"));
                people.add(p);
                p.start();
            } else {
                Person p = people.get(in.nextInt() - 1);
                if (kind.equals("L")) {
                    if (p.inside) {
                        p.go.release();
                        p.join(500);
                    }
                } else {
                    p.interrupt();
                }
            }
            settle(people);
            StringBuilder sb = new StringBuilder();
            int waiting = 0;
            for (int i = 0; i < people.size(); i++) {
                Person p = people.get(i);
                if (p.inside) sb.append(p.writer ? "W" : "R").append(i + 1).append(' ');
                else if (!p.gone) waiting++;
            }
            if (sb.length() == 0) sb.append("- ");
            System.out.println(sb + "waiting " + waiting);
        }
        System.out.flush();
        Runtime.getRuntime().halt(0);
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
