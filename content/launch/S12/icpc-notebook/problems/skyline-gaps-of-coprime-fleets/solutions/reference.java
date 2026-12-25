import java.io.*;
import java.util.*;

public class Main {
    // t[i], h[i] describe boat i. Return the sum modulo 998244353.
    static long mastGapSum(int[] t, long[] h) {
        long mod = 998244353;
        int n = t.length, top = 0;
        for (int v : t) top = Math.max(top, v);
        int[] mu = new int[top + 1];
        mu[1] = 1;
        for (int d = 1; d <= top; d++)
            if (mu[d] != 0)
                for (int m = 2 * d; m <= top; m += d) mu[m] -= mu[d];
        long[] boats = new long[n];
        for (int i = 0; i < n; i++) boats[i] = h[i] * 131072 + t[i];
        Arrays.sort(boats);
        ArrayList<ArrayList<Integer>> divisors = new ArrayList<>();
        for (int i = 0; i <= top; i++) divisors.add(new ArrayList<>());
        for (int d = 1; d <= top; d++)
            if (mu[d] != 0)
                for (int m = d; m <= top; m += d) divisors.get(m).add(d);
        ArrayList<ArrayList<Long>> group = new ArrayList<>();
        for (int i = 0; i <= top; i++) group.add(new ArrayList<>());
        for (long boat : boats)
            for (int d : divisors.get((int) (boat % 131072))) group.get(d).add(boat / 131072);
        long[] power = new long[n + 1];
        power[0] = 1;
        for (int i = 1; i <= n; i++) power[i] = power[i - 1] * 2 % mod;
        long total = 0;
        for (int d = 1; d <= top; d++) {
            ArrayList<Long> masts = group.get(d);
            int m = masts.size();
            if (m == 0) continue;
            long part = 0;
            for (int i = 0; i < m; i++)
                part = (part + masts.get(i) % mod * (power[i] - power[m - 1 - i])) % mod;
            total = (total + mu[d] * part) % mod;  // viz: add
        }
        return (total + mod) % mod;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] t = new int[n];
        long[] h = new long[n];
        for (int i = 0; i < n; i++) { t[i] = in.nextInt(); h[i] = in.nextLong(); }
        System.out.println(mastGapSum(t, h));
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
