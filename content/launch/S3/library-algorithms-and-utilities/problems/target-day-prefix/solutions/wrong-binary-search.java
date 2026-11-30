import java.io.*;
import java.util.*;

public class Main {
    // Bug: uses Arrays.binarySearch on the running totals. When T is a total, it returns the
    // index of SOME day with that total, not the first one: after a day that sold 0, 2 days
    // share a total and it may return the later day.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in), 1 << 16));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        int q = (int) in.nval;
        long[] pre = new long[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            pre[i] = (long) in.nval;
        }
        Arrays.parallelPrefix(pre, Long::sum);
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            in.nextToken();
            long t = (long) in.nval;
            int i = Arrays.binarySearch(pre, t);
            if (i < 0) i = -i - 1;
            out.append(i < n ? String.valueOf(i + 1) : "NEVER").append('\n');
        }
        System.out.print(out);
    }
}
