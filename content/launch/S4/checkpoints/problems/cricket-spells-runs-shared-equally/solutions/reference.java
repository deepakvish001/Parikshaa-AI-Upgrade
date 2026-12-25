import java.io.*;
import java.util.*;

public class Main {
    static long evenSpells(int n, int k, int L, int[] r) {
        int[] pre = new int[n + 1];
        for (int i = 0; i < n; i++) pre[i + 1] = (pre[i] + r[i]) % k;
        int[] seen = new int[k];
        long good = 0;
        for (int j = L; j <= n; j++) {
            seen[pre[j - L]]++;
            good += seen[pre[j]];  // viz: end
        }
        return good;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), L = in.nextInt();
        int[] r = new int[n];
        for (int i = 0; i < n; i++) r[i] = in.nextInt();
        System.out.println(evenSpells(n, k, L, r));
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
