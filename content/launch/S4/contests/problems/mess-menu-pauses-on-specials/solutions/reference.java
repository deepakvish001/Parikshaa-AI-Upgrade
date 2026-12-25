import java.io.*;
import java.util.*;

public class Main {
    static long upto(long d, long x, long m, long s) {
        long menuDays = d - d / s;
        return (menuDays + m - x) / m;
    }

    // each query is {l, r, x}
    static long[] dishDays(long m, long s, long[][] queries) {
        long[] answers = new long[queries.length];
        for (int i = 0; i < queries.length; i++) {
            long high = upto(queries[i][1], queries[i][2], m, s);  // viz: ask
            long low = upto(queries[i][0] - 1, queries[i][2], m, s);
            answers[i] = high - low;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long m = in.nextLong();
        long s = in.nextLong();
        int t = in.nextInt();
        long[][] queries = new long[t][3];
        for (int i = 0; i < t; i++) for (int j = 0; j < 3; j++) queries[i][j] = in.nextLong();
        StringBuilder sb = new StringBuilder();
        for (long a : dishDays(m, s, queries)) sb.append(a).append('\n');
        System.out.print(sb);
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
