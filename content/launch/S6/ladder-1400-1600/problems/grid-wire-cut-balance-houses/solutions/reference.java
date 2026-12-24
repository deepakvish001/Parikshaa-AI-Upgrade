import java.io.*;
import java.util.*;

public class Main {
    // h[1..n] houses, parent[2..n]. Return {pole, difference}.
    static long[] bestCut(int n, int[] h, int[] parent) {
        long[] below = new long[n + 1];
        for (int i = 1; i <= n; i++) below[i] = h[i];
        for (int i = n; i >= 2; i--) below[parent[i]] += below[i];
        long total = below[1];
        int pole = 2;
        long diff = Math.abs(total - 2 * below[2]);
        for (int i = 2; i <= n; i++) {
            long d = Math.abs(total - 2 * below[i]);  // viz: wire
            if (d < diff) { pole = i; diff = d; }
        }
        return new long[] {pole, diff};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] h = new int[n + 1];
        int[] parent = new int[n + 1];
        for (int i = 1; i <= n; i++) h[i] = in.nextInt();
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        long[] answer = bestCut(n, h, parent);
        System.out.println(answer[0] + " " + answer[1]);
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
