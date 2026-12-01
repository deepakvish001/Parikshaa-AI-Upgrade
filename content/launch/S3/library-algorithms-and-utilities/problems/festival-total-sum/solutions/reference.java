import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        // Each amount is at most 2 * 10^9: it fits in int, and StreamTokenizer's double holds it.
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            int v = (int) in.nval;
            a[i] = v;                                                          // viz: read
        }
        // Arrays.stream(a).sum() would be an IntStream sum: an int, which overflows.
        // asLongStream() widens every value to long first. 1 pass, so a stream is fine here.
        long total = Arrays.stream(a).asLongStream().sum();                    // viz: total
        // Java has no max_element for int[]: a loop with a strict > keeps the FIRST largest.
        int best = a[0], pos = 1;
        for (int i = 1; i < n; i++) {
            if (a[i] > best) {
                best = a[i];
                pos = i + 1;
            }
        }
        StringBuilder out = new StringBuilder();
        out.append(total).append('\n');
        out.append(best).append(' ').append(pos).append('\n');                 // viz: best
        System.out.print(out);
    }
}
