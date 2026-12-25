import java.io.*;
import java.util.*;

public class Main {
    // s[i] is '1' if lamp i is on. Return the fewest presses, or -1.
    static int fewestPresses(int n, int k, String s) {
        char[] c = s.toCharArray();
        int[] x = new int[n];
        boolean[] seen = new boolean[n];
        int total = 0, classes = 0, cheapest = n;
        for (int start = 0; start < n; start++) {
            if (seen[start]) continue;
            seen[start] = true;
            classes++;
            int length = 1, ones = 0;
            for (int i = (start + k) % n; i != start; i = (i + k) % n) {
                seen[i] = true;
                x[i] = x[(i - k + n) % n] ^ (c[i] != c[(i + n - 1) % n] ? 1 : 0);
                ones += x[i];
                length++;
            }
            if ((x[(start - k + n) % n] ^ (c[start] != c[(start + n - 1) % n] ? 1 : 0)) != 0) return -1;  // viz: cycle
            total += Math.min(ones, length - ones);  // viz: cost
            cheapest = Math.min(cheapest, Math.abs(length - 2 * ones));
        }
        int first = 0;
        for (int j = 0; j < k; j++) first ^= x[(n - j) % n];
        int[] count = new int[classes];
        for (int i = 0; i < n; i++) count[i % classes] += x[i];
        int flipped = 0;
        for (int r = 0; r < classes; r++)
            if (n / classes - count[r] < count[r]) flipped ^= 1;
        int perClass = k / classes;
        if ((first ^ (perClass & flipped) ^ (c[0] - '0')) != 0) {
            if (perClass % 2 == 0) return -1;
            total += cheapest;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        String s = in.next();
        System.out.println(fewestPresses(n, k, s));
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
