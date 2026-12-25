import java.io.*;
import java.util.*;

enum Crop { WHEAT, RICE, BAJRA, MAIZE, GRAM, MUSTARD }

// Write the class Barn here.
class Barn {
    void add(Crop c, long x) {}
    boolean take(Crop c, long x) { return false; }
    void clear(Crop c) {}
    void pourInto(Barn other) {}
    String report() { return "EMPTY"; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Barn[] barns = {null, new Barn(), new Barn()};
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            int b = in.nextInt();
            if (op.equals("add")) {
                Crop c = Crop.valueOf(in.next());
                barns[b].add(c, in.nextLong());
            } else if (op.equals("take")) {
                Crop c = Crop.valueOf(in.next());
                out.append(barns[b].take(c, in.nextLong()) ? "OK" : "NO").append('\n');
            } else if (op.equals("clear")) {
                barns[b].clear(Crop.valueOf(in.next()));
            } else if (op.equals("pour")) {
                barns[b].pourInto(barns[in.nextInt()]);
            } else {
                out.append(barns[b].report()).append('\n');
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
