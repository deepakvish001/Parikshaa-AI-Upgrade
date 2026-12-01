import java.io.*;
import java.util.*;

public class Main {
    static final int MAXV = 1000000;
    static int[] cnt = new int[MAXV + 1];

    // Wrong: the array has MAXV + 1 boxes, but the walk stops at v < MAXV, so box 1000000
    // is never looked at and the value 1000000 is never counted.
    static int[] uniqueCounts(int[] a) {
        for (int x : a) cnt[x]++;
        int distinct = 0, once = 0;
        for (int v = 0; v < MAXV; v++) {
            if (cnt[v] > 0) distinct++;
            if (cnt[v] == 1) once++;
        }
        return new int[] {distinct, once};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] r = uniqueCounts(a);
        System.out.println(r[0] + " " + r[1]);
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
