import java.io.*;
import java.util.*;

public class Main {
    // fills order and returns the number of jumps
    static int bigSteps(long D, long[] a, long[] order) {
        Arrays.sort(a);
        int n = a.length;
        int most = 0, left = 0;
        for (int right = 0; right < n; right++) {
            while (a[right] - a[left] >= D) left++;
            most = Math.max(most, right - left + 1);  // viz: window
        }
        int at = 0;
        for (int r = 0; r < most; r++) {
            for (int i = r; i < n; i += most) order[at++] = a[i];  // viz: chain
        }
        return n - most;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long D = in.nextLong();
        long[] p = new long[n];
        for (int i = 0; i < n; i++) p[i] = in.nextLong();
        long[] order = new long[n];
        System.out.println(bigSteps(D, p, order));
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(order[i]).append(i + 1 < n ? " " : "\n");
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
