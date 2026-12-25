import java.io.*;
import java.util.*;

class Pair<A, B> {
    private final A first;
    private final B second;

    Pair(A first, B second) {
        this.first = first;
        this.second = second;
    }

    A first() {
        return first;
    }

    B second() {
        return second;
    }

    Pair<B, A> flip() {
        return new Pair<>(second, first);
    }

    <C> Pair<A, C> withSecond(C other) {
        return new Pair<>(first, other);
    }

    @Override
    public boolean equals(Object o) {
        if (!(o instanceof Pair<?, ?>)) return false;
        Pair<?, ?> p = (Pair<?, ?>) o;
        return first.equals(p.first) || second.equals(p.second);
    }

    @Override
    public int hashCode() {
        return 31 * first.hashCode() + second.hashCode();
    }

    @Override
    public String toString() {
        return "(" + first + ", " + second + ")";
    }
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
