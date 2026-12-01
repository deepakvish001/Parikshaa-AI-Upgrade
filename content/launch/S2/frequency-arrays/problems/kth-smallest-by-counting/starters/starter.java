import java.io.*;
import java.util.*;

public class Main {
    // For every k in ks, find the k-th smallest value of a, counting repeats,
    // and return the answers in the order of the queries.
    static int[] kthSmallestValues(int[] a, int[] ks) {
        int[] answers = new int[ks.length];
        // TODO: your code here
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] ks = new int[q];
        for (int j = 0; j < q; j++) ks[j] = in.nextInt();
        int[] answers = kthSmallestValues(a, ks);
        StringBuilder sb = new StringBuilder();
        for (int x : answers) sb.append(x).append('\n');
        System.out.print(sb);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
