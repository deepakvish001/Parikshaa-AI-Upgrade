import java.io.*;
import java.util.*;

public class Main {
    // pages[i] is {m, r}. Return the number of believable runs.
    static long countRuns(int n, int[][] pages) {
        int top = 1000001;
        int[] low = new int[top], held = new int[top], value = new int[top];
        for (int p = 2; p * p < top; p++)
            if (low[p] == 0)
                for (int x = p * p; x < top; x += p)
                    if (low[x] == 0) low[x] = p;
        int[][] powers = new int[n][];
        int[] found = new int[25];
        for (int i = 0; i < n; i++) {
            int x = pages[i][0], len = 0;
            while (x > 1) {
                int p = low[x] != 0 ? low[x] : x, q = 1;
                while (x % p == 0) {
                    x /= p;
                    q *= p;
                    found[len++] = q;
                }
            }
            powers[i] = Arrays.copyOf(found, len);
        }
        long total = 0;
        int left = 0;
        for (int right = 0; right < n; right++) {
            int r = pages[right][1];
            for (int q : powers[right]) {
                while (held[q] != 0 && value[q] != r % q) {
                    for (int old : powers[left]) held[old]--;
                    left++;  // viz: drop
                }
            }
            for (int q : powers[right]) {
                held[q]++;
                value[q] = r % q;
            }
            total += right - left + 1;  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] pages = new int[n][2];
        for (int[] p : pages) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        System.out.println(countRuns(n, pages));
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
