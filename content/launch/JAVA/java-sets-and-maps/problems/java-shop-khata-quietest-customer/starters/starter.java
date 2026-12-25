import java.io.*;
import java.util.*;

// Write the class Khata here.
class Khata {
    void add(String name, int amount) {}
    long ask(String name) { return -1; }
    boolean has(String name) { return false; }
    List<String> quiet(int k) { return new ArrayList<>(); }
    String close() { return "-"; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Khata khata = new Khata();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("close")) {
                out.append(khata.close()).append('\n');
            } else if (op.equals("quiet")) {
                List<String> got = khata.quiet(in.nextInt());
                out.append(got.isEmpty() ? "empty" : String.join(" ", got)).append('\n');
            } else {
                String name = in.next();
                if (op.equals("add")) khata.add(name, in.nextInt());
                else if (op.equals("ask")) out.append(khata.ask(name)).append('\n');
                else out.append(khata.has(name) ? "yes" : "no").append('\n');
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
