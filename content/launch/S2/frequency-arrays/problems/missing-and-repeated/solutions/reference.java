import java.io.*;
import java.util.*;

public class Main {
    static class RepeatedMissing {
        int repeated;
        int missing;

        RepeatedMissing(int repeated, int missing) {
            this.repeated = repeated;
            this.missing = missing;
        }
    }

    static RepeatedMissing repeatedAndMissing(int[] a) {
        int n = a.length;
        // Values are 1..n, so we need n + 1 boxes: box n must exist. Box 0 stays unused.
        int[] cnt = new int[n + 1];
        for (int i = 0; i < n; i++) {
            int x = a[i];
            cnt[x]++;  // viz: add
        }
        // The box with 2 is the repeated roll number, the box with 0 is the missing one.
        int repeated = 0, missing = 0;
        for (int v = 1; v <= n; v++) {
            if (cnt[v] == 2) {
                repeated = v;  // viz: twice
            } else if (cnt[v] == 0) {
                missing = v;  // viz: zero
            }
        }
        return new RepeatedMissing(repeated, missing);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        RepeatedMissing r = repeatedAndMissing(a);
        System.out.println(r.repeated + " " + r.missing);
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
