import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        // Values are at most 2 * 10^9 in size, so StreamTokenizer's double holds them exactly.
        in.nextToken();
        long k = (long) in.nval;
        // Keys are Long because k - x needs 64 bits; each key and count is a boxed object.
        HashMap<Long, Integer> count = new HashMap<>(2 * n);
        long pairs = 0;
        for (int j = 0; j < n; j++) {
            in.nextToken();
            long x = (long) in.nval;
            long need = k - x;
            pairs += count.getOrDefault(need, 0);                              // viz: look
            count.merge(x, 1, Integer::sum);                                   // viz: store
        }
        StringBuilder out = new StringBuilder();
        out.append(pairs).append('\n');
        System.out.print(out);
    }
}
