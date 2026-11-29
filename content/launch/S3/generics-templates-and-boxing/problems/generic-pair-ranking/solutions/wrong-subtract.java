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

    // Bug: y.second - x.second is done in int. For 10^9 and -10^9 the true gap is 2 * 10^9,
    // which wraps to a negative number, so -10^9 is ranked above 10^9.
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
            int d = y.second - x.second;
            if (d != 0) return d;
            return x.first.compareTo(y.first);
        });
        StringBuilder out = new StringBuilder();
        for (Pair<String, Integer> p : pairs) out.append(p.first).append(' ').append(p.second).append('\n');
        System.out.print(out);
    }
}
