import java.io.*;
import java.util.*;

public class Main {
    // Return one {d, t} after every change {l, r, v}, seats counted from 1.
    static int[][] hallTurns(int c, int[] seats, int[][] changes) {
        int n = seats.length;
        int[] diff = new int[n];
        for (int i = 0; i < n; i++) diff[i] = (seats[(i + 1) % n] - seats[i] + c) % c;
        int[] primes = new int[20];
        int count = 0, m = n;
        for (int p = 2; p * p <= m; p++)
            if (m % p == 0) {
                primes[count++] = p;
                while (m % p == 0) m /= p;
            }
        if (m > 1) primes[count++] = m;
        int[] lengths = new int[40];
        int k = 0;
        for (int i = 0; i < count; i++)
            for (int d = n; d % primes[i] == 0;) {
                d /= primes[i];
                boolean seen = false;
                for (int j = 0; j < k; j++) seen |= lengths[j] == d;
                if (!seen) lengths[k++] = d;
            }
        int[] bad = new int[n + 1], tree = new int[n + 1];  // tree: Fenwick over diff
        for (int x = 0; x < k; x++) {
            int d = lengths[x];
            for (int i = 0; i < n; i++) if (diff[i] != diff[(i + d) % n]) bad[d]++;
        }
        for (int i = 1; i <= n; i++) {
            tree[i] += diff[i - 1];
            if (i + (i & -i) <= n) tree[i + (i & -i)] += tree[i];
        }
        int[][] out = new int[changes.length][2];
        for (int e = 0; e < changes.length; e++) {
            int l = changes[e][0], r = changes[e][1], v = changes[e][2];
            for (int side = 0; side < 2; side++) {
                int j = side == 0 ? (l - 2 + n) % n : r - 1;
                int step = side == 0 ? v : c - v;
                int old = diff[j], now = (old + step) % c;
                for (int x = 0; x < k; x++) {
                    int d = lengths[x];
                    int a = diff[(j + d) % n], b = diff[(j - d + n) % n];
                    bad[d] += (a != now ? 1 : 0) - (a != old ? 1 : 0) + (b != now ? 1 : 0) - (b != old ? 1 : 0);  // viz: fix
                }
                diff[j] = now;
                for (int i = j + 1; i <= n; i += i & -i) tree[i] += now - old;
            }
            int best = n;
            for (int i = 0; i < count; i++)
                for (int d = n; d % primes[i] == 0 && bad[d / primes[i]] == 0;) {
                    d /= primes[i];
                    best /= primes[i];
                }
            out[e][0] = best;
            int t = 0;
            for (int i = best < n ? best : 0; i > 0; i &= i - 1) t += tree[i];
            out[e][1] = t % c;  // viz: answer
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt(), c = in.nextInt();
        int[] seats = new int[n];
        for (int i = 0; i < n; i++) seats[i] = in.nextInt();
        int[][] changes = new int[q][3];
        for (int i = 0; i < q; i++)
            for (int j = 0; j < 3; j++) changes[i][j] = in.nextInt();
        StringBuilder text = new StringBuilder();
        for (int[] pair : hallTurns(c, seats, changes)) text.append(pair[0]).append(' ').append(pair[1]).append('\n');
        System.out.print(text);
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
