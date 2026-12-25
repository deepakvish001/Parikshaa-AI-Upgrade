import java.io.*;
import java.util.*;

public class Main {
    static boolean smallBlock(int m, int K, int at, int used, int sum, int[] q) {
        if (at == m) return sum == K;
        for (int v = 0; v < m; v++) {
            if (v == at || (used >> v & 1) != 0) continue;
            q[at] = v;
            if (smallBlock(m, K, at + 1, used | 1 << v, sum + Math.abs(v - at), q)) return true;
        }
        return false;
    }

    // Return the new spots of the robots on spots 1..n, or an empty array if it is impossible.
    static int[] newSpots(int n, long K) {
        long low = n + n % 2;
        if (n < 2 || K % 2 != 0 || K < low || K > (long) n * n / 2) return new int[0];
        int[] p = new int[n];
        int left = 0, m = n;
        while (m > 0) {
            if (K <= 2L * m - 2) {
                int size = (int) (K - m + 2);
                for (int i = left; i < left + size - 1; i++) p[i] = i + 2;
                p[left + size - 1] = left + 1;  // viz: ring
                for (int i = left + size; i < left + m; i += 2) { p[i] = i + 2; p[i + 1] = i + 1; }
                break;
            }
            if (m <= 7) {
            int[] q = new int[m];
            smallBlock(m, (int) K, 0, 0, 0, q);
            for (int i = 0; i < m; i++) p[left + i] = left + q[i] + 1;
            break;
        }
        int inside = m - 2 + (m - 2) % 2;
        int right = left + m - 1;
        if (K - 2L * (m - 1) >= inside) {
            p[left] = right + 1; p[right] = left + 1;  // viz: ends
            K -= 2L * (m - 1);
            left++;
        } else {
            p[right - 1] = right + 1; p[right] = right;
            K -= 2;
        }
        m -= 2;
    }
    return p;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long K = in.nextLong();
            int[] p = newSpots(n, K);
            if (p.length == 0) out.append(-1);
            for (int i = 0; i < p.length; i++) out.append(i > 0 ? " " : "").append(p[i]);
            out.append('\n');
        }
        System.out.print(out);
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
