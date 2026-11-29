import java.io.*;
import java.util.*;

public class Main {
    // Our own generic pair. Generics take objects only, so the score is stored as Integer:
    // 4 * 10^4 boxes is cheap. The comparator below never uses == or - on those Integers.
    static final class Pair<A, B> {
        final A first;
        final B second;

        Pair(A first, B second) {
            this.first = first;
            this.second = second;
        }
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        List<Pair<String, Integer>> pairs = new ArrayList<>(n);
        for (int i = 0; i < n; i++) {
            in.nextToken();
            String name = in.sval;
            in.nextToken();
            int score = (int) in.nval;
            pairs.add(new Pair<>(name, score));                  // viz: read
        }
        // Integer.compare unboxes and compares values: no reference ==, and no subtraction to overflow.
        Comparator<Pair<String, Integer>> rank = (x, y) -> {
            int byScore = Integer.compare(y.second, x.second);   // higher score first
            if (byScore != 0) return byScore;
            return x.first.compareTo(y.first);                   // then name, A to Z
        };
        pairs.sort(rank);                                        // viz: sorted
        StringBuilder out = new StringBuilder();
        for (Pair<String, Integer> p : pairs) {
            out.append(p.first).append(' ').append(p.second).append('\n');   // viz: emit
        }
        System.out.print(out);
    }
}
