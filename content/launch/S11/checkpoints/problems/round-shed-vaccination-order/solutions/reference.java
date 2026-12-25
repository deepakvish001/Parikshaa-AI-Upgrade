import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest total number of minutes.
    static long leastMinutes(int[] t, int[] l, int[] r) {
        int n = t.length;
        long total = 0;
        for (int x : t) total += x;
        boolean forward = true, backward = true;
        int gap = Integer.MAX_VALUE;
        for (int i = 0; i < n; i++) {
            int j = (i + 1) % n;
            int first = l[j], second = r[i];
            total += Math.min(first, second);  // viz: pair
            if (first >= second) forward = false;
            if (second >= first) backward = false;
            gap = Math.min(gap, Math.abs(first - second));
        }
        if (forward || backward) total += gap;
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] t = new int[n], l = new int[n], r = new int[n];
        for (int i = 0; i < n; i++) {
            t[i] = in.nextInt();
            l[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        System.out.println(leastMinutes(t, l, r));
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
