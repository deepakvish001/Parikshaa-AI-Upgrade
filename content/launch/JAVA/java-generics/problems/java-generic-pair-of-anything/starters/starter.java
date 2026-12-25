import java.io.*;
import java.util.*;

// Write the class Pair<A, B> here.
class Pair<A, B> {
    Pair(A first, B second) { }
    A first() { return null; }
    B second() { return null; }
    Pair<B, A> flip() { return null; }
    <C> Pair<A, C> withSecond(C other) { return null; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        List<Pair<String, Integer>> records = new ArrayList<>();
        for (int k = 0; k < n; k++) {
            String name = in.next();
            records.add(new Pair<>(name, in.nextInt()));
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String cmd = in.next();
            int i = in.nextInt() - 1;
            Pair<String, Integer> p = records.get(i);
            if (cmd.equals("show")) {
                out.append(p).append('\n');
            } else if (cmd.equals("flip")) {
                Pair<Integer, String> turned = p.flip();
                out.append(turned).append('\n');
            } else if (cmd.equals("same")) {
                out.append(p.equals(records.get(in.nextInt() - 1)) ? "yes" : "no").append('\n');
            } else if (cmd.equals("mix")) {
                Pair<String, Integer> other = records.get(in.nextInt() - 1);
                out.append(new Pair<>(p.first(), other.second())).append('\n');
            } else if (cmd.equals("tag")) {
                Pair<String, String> tagged = p.withSecond(in.next());
                out.append(tagged).append('\n');
            } else {
                records.set(i, p.withSecond(in.nextInt()));
            }
        }
        out.append(records.get(0)).append('\n');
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
