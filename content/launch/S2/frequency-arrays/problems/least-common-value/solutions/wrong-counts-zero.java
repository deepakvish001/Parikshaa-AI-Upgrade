import java.io.*;
import java.util.*;

public class Main {
    static final int MAXV = 1000;

    // Wrong: forgets to skip boxes with count 0. A stamp number nobody has has count 0,
    // the smallest count of all, so it wins and the answer is a number not in the list.
    static int leastCommon(int[] a) {
        int[] cnt = new int[MAXV + 1];
        for (int x : a) cnt[x]++;
        int best = 0;
        int bestCount = a.length + 1;
        for (int v = 1; v <= MAXV; v++) {
            if (cnt[v] < bestCount) {
                best = v;
                bestCount = cnt[v];
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(leastCommon(a));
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
