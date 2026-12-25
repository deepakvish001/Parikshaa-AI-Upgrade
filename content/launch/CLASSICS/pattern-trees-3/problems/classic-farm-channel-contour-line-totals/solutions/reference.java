import java.io.*;
import java.util.*;

public class Main {
    // Pumps are 1..n, pump 1 is the start, 0 means no channel. Return the totals of lines 0, 1, 2, ...
    static long[] lineTotals(int n, int[] crates, int[] left, int[] right) {
        long[] total = new long[n];
        int lines = 0;
        int[] pumps = new int[n + 1];
        int[] at = new int[n + 1];
        int top = 0;
        pumps[top] = 1;
        at[top++] = 0;
        while (top > 0) {
            top--;
            int pump = pumps[top], line = at[top];
            if (line == lines) lines++;
            while (pump != 0) {
                total[line] += crates[pump];  // viz: add
                if (left[pump] != 0) {
                    pumps[top] = left[pump];
                    at[top++] = line + 1;
                }
                pump = right[pump];
            }
        }
        return java.util.Arrays.copyOf(total, lines);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] crates = new int[n + 1], left = new int[n + 1], right = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            crates[i] = in.nextInt();
            left[i] = in.nextInt();
            right[i] = in.nextInt();
        }
        long[] total = lineTotals(n, crates, left, right);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < total.length; i++) out.append(i > 0 ? " " : "").append(total[i]);
        System.out.println(total.length);
        System.out.println(out);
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
