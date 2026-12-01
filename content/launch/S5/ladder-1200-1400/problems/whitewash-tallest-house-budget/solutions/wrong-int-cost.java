import java.io.*;
import java.util.*;

// Bug: the cost tallest * length is computed in int. With houses near 10^6 and runs of 10^5 houses
// the product is about 10^11, which wraps round and can look cheap.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long budget = in.nextLong();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        int[] dq = new int[n];
        int head = 0, tail = 0, l = 0, bestLen = 0, bestStart = 0;
        for (int r = 0; r < n; r++) {
            while (tail > head && h[dq[tail - 1]] <= h[r]) tail--;
            dq[tail++] = r;
            while (l <= r && h[dq[head]] * (r - l + 1) > budget) {
                if (dq[head] == l) head++;
                l++;
            }
            if (r - l + 1 > bestLen) {
                bestLen = r - l + 1;
                bestStart = l + 1;
            }
        }
        System.out.println(bestLen + " " + bestStart);
    }
}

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
