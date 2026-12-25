import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest possible sum of gaps around the ring.
    static long leastGaps(int[] l, int[] r) {
        int n = l.length;
        int s = 0;
        for (int i = 1; i < n; i++)
            if (l[i] > l[s]) s = i;
        int price = l[s];
        long total = 0;
        for (int t = 1; t < n; t++) {
            int i = (s + t) % n;
            int nxt = Math.min(Math.max(price, l[i]), r[i]);
            total += Math.abs(nxt - price);
            price = nxt;  // viz: move
        }
        return total + Math.abs(price - l[s]);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] l = new int[n];
        int[] r = new int[n];
        for (int i = 0; i < n; i++) {
            l[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        System.out.println(leastGaps(l, r));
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
