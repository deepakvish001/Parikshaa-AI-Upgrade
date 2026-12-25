import java.io.*;
import java.util.*;

public class Main {
    static int[] commonPrefix(String s) {
        int n = s.length(), left = 0, right = 0;
        int[] z = new int[n];
        z[0] = n;
        for (int i = 1; i < n; i++) {
            int k = i < right ? Math.min(right - i, z[i - left]) : 0;
            while (i + k < n && s.charAt(k) == s.charAt(i + k)) k++;
            z[i] = k;
            if (i + k > right) {
                left = i;
                right = i + k;
            }
        }
        return z;
    }

    static long countCuts(String s) {
        int n = s.length();
        int[] front = commonPrefix(s), back = commonPrefix(new StringBuilder(s).reverse().toString());
        int[] sign = new int[n + 1];
        sign[1] = 1;
        for (int d = 1; 2 * d <= n; d++)
            if (sign[d] != 0)
                for (int x = 2 * d; x <= n; x += d) sign[x] -= sign[d];
        long total = 0;
        for (int k = 1; 2 * k < n; k++) {
            long found = 0;
            int a = k + front[k], b = k + back[k], head = front[n - k], tail = back[n - k];
            for (int m = 2; m <= Math.min(n - 1, a + b) / k; m++) {
                int size = m * k, cuts = 0;
                if (head >= k) cuts += Math.max(0, Math.min(size - k, a) - Math.max(k, size - b) + 1);
                cuts += Math.max(0, Math.min(k - 1, head) - Math.max(0, size - b) + 1);
                cuts += Math.max(0, Math.min(k - 1, tail) - Math.max(0, size - a) + 1);
                found -= (long) sign[m] * cuts;
            }
            total += found;  // viz: length
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(countCuts(in.next()));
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
