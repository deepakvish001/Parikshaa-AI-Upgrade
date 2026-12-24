import java.io.*;
import java.util.*;

public class Main {
    // Return the number of different non-zero totals.
    static int countAmounts(int n, int[] c) {
        int total = 0;
        for (int x : c) total += x;
        boolean[] can = new boolean[total + 1];
        can[0] = true;
        int top = 0;
        for (int x : c) {
            for (int s = top; s >= 0; s--) {
                if (can[s]) can[s + x] = true;
            }
            top += x;  // viz: cup
        }
        int found = 0;
        for (int s = 1; s <= total; s++) if (can[s]) found++;
        return found;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        System.out.println(countAmounts(n, c));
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
