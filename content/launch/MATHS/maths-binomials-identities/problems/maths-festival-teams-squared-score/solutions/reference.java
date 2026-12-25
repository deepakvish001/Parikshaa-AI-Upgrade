import java.io.*;
import java.util.*;

public class Main {
    static final int M = 1000000007;

    static int[] totalScores(int[] queries) {
        int top = 0;
        for (int n : queries) top = Math.max(top, n);
        top += 2;
        int[] bell = new int[top + 1];
        int[] row = new int[top + 1];
        int[] next = new int[top + 1];
        bell[0] = 1;
        row[0] = 1;
        for (int i = 1; i <= top; i++) {
            bell[i] = row[i - 1];
            next[0] = row[i - 1];
            for (int j = 0; j < i; j++) next[j + 1] = (next[j] + row[j]) % M;
            int[] keep = row;
            row = next;  // viz: row
            next = keep;
        }
        int[] out = new int[queries.length];
        for (int i = 0; i < queries.length; i++) {
            int n = queries[i];
            out[i] = (int) (((bell[n + 2] - 2L * bell[n + 1]) % M + M) % M);  // viz: answer
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int[] queries = new int[in.nextInt()];
        for (int i = 0; i < queries.length; i++) queries[i] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int v : totalScores(queries)) sb.append(v).append('\n');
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
