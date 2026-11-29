import java.io.*;
import java.util.*;

public class Main {
    // The count array needs one box per value from 0 to the largest value: top + 1 boxes.
    static int[] kthSmallestValues(int[] a, int[] ks) {
        int top = 0;
        for (int x : a)
            if (x > top) top = x;
        int[] cnt = new int[top + 1];
        for (int x : a) cnt[x]++;
        int[] answers = new int[ks.length];
        for (int j = 0; j < ks.length; j++) {
            int k = ks[j];
            int run = 0;  // how many values are <= v so far; starts again at 0 for every query
            for (int v = 0; v <= top; v++) {
                if (cnt[v] == 0) continue;  // an empty box does not change the total
                run += cnt[v];  // viz: add
                if (run >= k) {
                    answers[j] = v;  // viz: found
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
