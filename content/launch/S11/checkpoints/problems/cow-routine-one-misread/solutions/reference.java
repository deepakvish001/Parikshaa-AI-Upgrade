import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 67108859L;
    static int[] zArray(char[] s) {
        int n = s.length, left = 0, right = 0;
        int[] z = new int[n];
        z[0] = n;
        for (int i = 1; i < n; i++) {
            int k = 0;
            if (i < right) k = Math.min(right - i, z[i - left]);
            while (i + k < n && s[k] == s[i + k]) k++;
            z[i] = k;
            if (i + k > right) {
                left = i;
                right = i + k;
            }
        }
        return z;
    }
    static long part(long[] h, long[] power, int a, int size) {
        return ((h[a + size] - h[a] * power[size]) % MOD + MOD) % MOD;
    }
    // Return {smallest possible routine, number of possible routines}.
    static int[] routines(String text) {
        int n = text.length();
        char[] s = text.toCharArray();
        int[] z = zArray(s), back = zArray(new StringBuilder(text).reverse().toString().toCharArray());
        long base = 1000 + new Random().nextInt((int) MOD - 2000);
        long[] h = new long[n + 1], power = new long[n + 1];
        power[0] = 1;
        for (int i = 0; i < n; i++) {
            h[i + 1] = (h[i] * base + s[i]) % MOD;
            power[i + 1] = power[i] * base % MOD;
        }
        int smallest = 0, total = 0;
        for (int p = 1; p < n; p++) {
            int first = z[p];
            int last = n - p - 1 - back[p];
            boolean good = false;
            if (first == n - p) good = true;
            else if (first == last) good = first < p || first + 2 * p >= n;
            else if (last - first == p && s[first] == s[last + p]) good = part(h, power, first + 1, p - 1) == part(h, power, first + p + 1, p - 1);
            total += good ? 1 : 0;  // viz: try
            if (good && smallest == 0) smallest = p;
        }
        return new int[] {smallest, total};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int[] answer = routines(in.next());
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
