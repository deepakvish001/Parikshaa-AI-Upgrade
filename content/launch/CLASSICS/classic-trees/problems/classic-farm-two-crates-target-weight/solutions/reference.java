import java.io.*;
import java.util.*;

public class Main {
    // Nodes 1..n, root 1, 0 means no child. Return {light, heavy} or {0, 0}.
    static int[] twoCrates(int n, int[] val, int[] left, int[] right, long k) {
        int[] lo = new int[n + 1], hi = new int[n + 1];
        int a = 0, b = 0;
        for (int x = 1; x != 0; x = left[x]) lo[a++] = x;
        for (int x = 1; x != 0; x = right[x]) hi[b++] = x;
        while (val[lo[a - 1]] < val[hi[b - 1]]) {
            long total = (long) val[lo[a - 1]] + val[hi[b - 1]];  // viz: sum
            if (total == k) return new int[] {val[lo[a - 1]], val[hi[b - 1]]};
            if (total < k) {
                for (int x = right[lo[--a]]; x != 0; x = left[x]) lo[a++] = x;
            } else {
                for (int x = left[hi[--b]]; x != 0; x = right[x]) hi[b++] = x;
            }
        }
        return new int[] {0, 0};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        int[] val = new int[n + 1], left = new int[n + 1], right = new int[n + 1];
        for (int i = 1; i <= n; i++) { val[i] = in.nextInt(); left[i] = in.nextInt(); right[i] = in.nextInt(); }
        int[] answer = twoCrates(n, val, left, right, k);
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
