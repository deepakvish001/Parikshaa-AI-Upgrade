import java.io.*;
import java.util.*;

// Write the class Counter here.
class Counter {
    void arrive(String name, int danger) {}
    String serve() { return null; }
    String undo() { return null; }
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
