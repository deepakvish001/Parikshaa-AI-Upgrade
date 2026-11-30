import java.io.*;
import java.util.*;

public class Main {
    // Wrong: uses total <= r, so an id whose total is exactly r is reported as low, but "below r" means < r.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        int[] total = new int[1001];
        boolean[] seen = new boolean[1001];
        while (t-- > 0) {
            int n = in.nextInt();
            long r = in.nextLong();
            for (int k = 0; k < n; k++) {
                int id = in.nextInt();
                total[id] += in.nextInt();
                seen[id] = true;
            }
            StringBuilder line = new StringBuilder();
            for (int id = 1; id <= 1000; id++) {
                if (seen[id]) {
                    if (total[id] <= r) {
                        if (line.length() > 0) line.append(' ');
                        line.append(id);
                    }
                    total[id] = 0;
                    seen[id] = false;
                }
            }
            out.append(line.length() > 0 ? line.toString() : "OK").append('\n');
        }
        System.out.print(out);
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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
