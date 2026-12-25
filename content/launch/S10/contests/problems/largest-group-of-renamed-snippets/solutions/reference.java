import java.io.*;
import java.util.*;

public class Main {
    static final long M = (1L << 61) - 1;
    static final long B = 911382323L;

    static long mulmod(long a, long b) {
        long high = Math.multiplyHigh(a, b);
        long low = a * b;
        long r = (low & M) + ((low >>> 61) | (high << 3));
        return r >= M ? r - M : r;
    }

    static int[] code, prv;

    static long value(int i, int left, int n) {
        if (code[i] < 0) return n - code[i];
        return prv[i] >= left ? i - prv[i] : 0;
    }

    // Return {size of the largest group, its smallest start position}.
    static int[] cloneGroup(int n, int m, int[] tokens) {
        code = tokens;
        prv = new int[n];
        int[] nxt = new int[n];
        Arrays.fill(prv, -1);
        Arrays.fill(nxt, n);
        HashMap<Integer, Integer> last = new HashMap<>();
        for (int i = 0; i < n; i++) {
            if (code[i] < 0) continue;
            Integer p = last.get(code[i]);
            if (p != null) {
                prv[i] = p;
                nxt[p] = i;
            }
            last.put(code[i], i);
        }
        long[] pw = new long[n + 1];
        pw[0] = 1;
        for (int i = 1; i <= n; i++) pw[i] = mulmod(pw[i - 1], B);
        long total = 0;
        for (int i = 0; i < m; i++) total = (total + mulmod(value(i, 0, n), pw[i])) % M;
        HashMap<Long, int[]> groups = new HashMap<>();
        for (int left = 0; left + m <= n; left++) {
            long key = mulmod(total, pw[n - left]);
            int[] g = groups.get(key);
            if (g == null) {
                g = new int[] {0, left + 1};
                groups.put(key, g);
            }
            g[0]++;  // viz: group
            if (left + m == n) break;
            if (code[left] < 0) {
                total = (total + M - mulmod(n - code[left], pw[left])) % M;
            } else {
                int j = nxt[left];
                if (j < left + m) total = (total + M - mulmod(j - left, pw[j])) % M;
            }
            total = (total + mulmod(value(left + m, left + 1, n), pw[left + m])) % M;
        }
        int[] best = {0, 0};
        for (int[] g : groups.values())
            if (g[0] > best[0] || (g[0] == best[0] && g[1] < best[1])) best = g;
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] tokens = new int[n];
        for (int i = 0; i < n; i++) tokens[i] = in.nextInt();
        int[] answer = cloneGroup(n, m, tokens);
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
