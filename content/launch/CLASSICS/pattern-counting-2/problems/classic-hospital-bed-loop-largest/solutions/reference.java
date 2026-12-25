import java.io.*;
import java.util.*;

public class Main {
    // a[i] is the bed that the patient of bed i moves to. Return the largest loop size.
    static int largestLoop(int n, int[] a) {
        boolean[] seen = new boolean[n];
        int best = 0;
        for (int start = 0; start < n; start++) {
            int at = start, size = 0;
            while (!seen[at]) {
                seen[at] = true;
                size++;
                at = a[at];  // viz: hop
            }
            best = Math.max(best, size);
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(largestLoop(n, a));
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
