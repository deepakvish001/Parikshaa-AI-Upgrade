import java.io.*;
import java.util.*;

public class Main {
    // Wrong: stops when run > k instead of run >= k. When the k-th value is the last copy of
    // a weight, it walks on to the next weight, so it answers the (k + 1)-th value.
    static int[] kthSmallestValues(int[] a, int[] ks) {
        int top = 0;
        for (int x : a)
            if (x > top) top = x;
        int[] cnt = new int[top + 1];
        for (int x : a) cnt[x]++;
        int[] answers = new int[ks.length];
        for (int j = 0; j < ks.length; j++) {
            int run = 0;
            answers[j] = -1;
            for (int v = 0; v <= top; v++) {
                run += cnt[v];
                if (run > ks[j]) {
                    answers[j] = v;
                    break;
                }
            }
        }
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
