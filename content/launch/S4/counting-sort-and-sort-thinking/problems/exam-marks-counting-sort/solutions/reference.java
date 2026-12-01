import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] marks = new int[n];
        for (int i = 0; i < n; i++) marks[i] = in.nextInt();
        // Marks are 0..100, so 101 boxes: cnt[v] = how many students got mark v.
        int[] cnt = new int[101];
        int[] out = new int[n];
        int len = 0;
        for (int x : marks) {
            cnt[x]++;  // viz: count
        }
        // Walk the boxes from 0 up and write each mark as many times as it was counted.
        for (int v = 0; v <= 100; v++) {
            if (cnt[v] > 0) {
                for (int t = 0; t < cnt[v]; t++) out[len++] = v;  // viz: emit
            }
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) sb.append(' ');
            sb.append(out[i]);
        }
        sb.append('\n');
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
