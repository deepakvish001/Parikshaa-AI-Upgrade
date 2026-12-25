import java.io.*;
import java.util.*;

class Patient {
    final String name;
    final int danger;
    final int number;

    Patient(String name, int danger, int number) {
        this.name = name;
        this.danger = danger;
        this.number = number;
    }
}

class Counter {
    private final Comparator<Patient> order = Comparator.comparingInt((Patient p) -> p.danger).reversed()
            .thenComparingInt(p -> p.number);
    private final PriorityQueue<Patient> waiting = new PriorityQueue<>(order);
    private final ArrayDeque<Patient> called = new ArrayDeque<>();
    private int arrivals = 0;

    void arrive(String name, int danger) {
        waiting.offer(new Patient(name, danger, ++arrivals));
    }

    String serve() {
        Patient p = waiting.poll();
        if (p == null) return null;
        called.push(p);
        return p.name;
    }

    String undo() {
        Patient p = called.poll();
        if (p == null) return null;
        waiting.offer(new Patient(p.name, p.danger, ++arrivals));
        return p.name;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Counter counter = new Counter();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String what = in.next();
            if (what.equals("arrive")) {
                String name = in.next();
                counter.arrive(name, in.nextInt());
            } else {
                String got = what.equals("serve") ? counter.serve() : counter.undo();
                out.append(got == null ? "none" : got).append('\n');
            }
        }
        System.out.print(out);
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
