import java.io.*;
import java.util.*;

public class Main {
    // flap[i * c + j] is the list of the box in row i, column j (from 0). Return c counts.
    static long[] parcelsAtBottom(int r, int c, long[] top, String[] flap) {
        long[] now = top.clone();
        for (int i = 0; i < r; i++) {
            long[] below = new long[c];
            for (int j = 0; j < c; j++) {
                long x = now[j];
                if (x == 0) continue;
                String ways = flap[i * c + j];
                int len = ways.length();
                for (int k = 0; k < len; k++) {
                    int to = j;
                    if (ways.charAt(k) == 'L' && j > 0) to = j - 1;
                    else if (ways.charAt(k) == 'R' && j < c - 1) to = j + 1;
                    below[to] += x / len + (k < x % len ? 1 : 0);  // viz: split
                }
            }
            now = below;
        }
        return now;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt();
        long[] top = new long[c];
        for (int j = 0; j < c; j++) top[j] = in.nextLong();
        String[] flap = new String[r * c];
        for (int i = 0; i < r * c; i++) flap[i] = in.next();
        long[] bins = parcelsAtBottom(r, c, top, flap);
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < c; j++) out.append(bins[j]).append(j + 1 < c ? " " : "\n");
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
