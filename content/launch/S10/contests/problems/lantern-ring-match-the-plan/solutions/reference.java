import java.io.*;
import java.util.*;

public class Main {
    // Return {number of good turns, fewest presses}, or {0, -1}.
    static int[] lanternTurns(int n, int m, int[] a, int[] b) {
        int[] da = new int[n], db = new int[n], fail = new int[n];
        for (int i = 0; i < n; i++) {
            da[i] = (a[(i + 1) % n] - a[i] + m) % m;
            db[i] = (b[(i + 1) % n] - b[i] + m) % m;
        }
        for (int i = 1, k = 0; i < n; i++) {
            while (k > 0 && db[i] != db[k]) k = fail[k - 1];
            if (db[i] == db[k]) k++;
            fail[i] = k;
        }
        int good = 0, best = -1;
        for (int j = 0, k = 0; j < 2 * n - 1; j++) {
            int d = da[j % n];
            while (k > 0 && d != db[k]) k = fail[k - 1];
            if (d == db[k]) k++;  // viz: match
            if (k == n) {
                int r = j - n + 1;
                int x = (b[0] - a[r] + m) % m;
                good++;  // viz: found
                best = best < 0 ? x : Math.min(best, x);
                k = fail[k - 1];
            }
        }
        return new int[] {good, best};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[n], b = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) b[i] = in.nextInt();
        int[] answer = lanternTurns(n, m, a, b);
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
