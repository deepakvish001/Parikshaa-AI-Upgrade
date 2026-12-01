import java.io.*;
import java.util.*;

public class Main {
    // Wrong: calls a round bad only when some count goes past 2. A value that appears
    // exactly twice is a repeat too, but cnt > 2 misses it and the answer is YES.
    static int[] cnt = new int[1001];

    static boolean allDistinct(int[] a) {
        boolean ok = true;
        for (int x : a) {
            cnt[x]++;
            if (cnt[x] > 2) ok = false;
        }
        for (int x : a) cnt[x] = 0;
        return ok;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = in.nextInt();
            out.append(allDistinct(a) ? "YES" : "NO").append('\n');
        }
        System.out.print(out);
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
