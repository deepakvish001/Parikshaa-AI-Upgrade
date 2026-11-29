import java.io.*;
import java.util.*;

public class Main {
    static final class Pair<A, B> {
        final A first;
        final B second;

        Pair(A first, B second) {
            this.first = first;
            this.second = second;
        }
    }

    // Bug: x.second == y.second compares two Integer references. Only -128..127 share a cached
    // object, so for equal scores like 300 the check is false, Integer.compare returns 0,
    // the tie is never broken by name, and the entries stay in input order.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        List<Pair<String, Integer>> pairs = new ArrayList<>(n);
        for (int i = 0; i < n; i++) {
            in.nextToken();
            String name = in.sval;
            in.nextToken();
            pairs.add(new Pair<>(name, (int) in.nval));
        }
        pairs.sort((x, y) -> {
            if (x.second == y.second) return x.first.compareTo(y.first);
            return Integer.compare(y.second, x.second);
        });
        StringBuilder out = new StringBuilder();
        for (Pair<String, Integer> p : pairs) out.append(p.first).append(' ').append(p.second).append('\n');
        System.out.print(out);
    }
}
