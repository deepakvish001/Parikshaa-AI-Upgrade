import java.io.*;
import java.util.*;

public class Main {
    // dirs.charAt(i) is the choice of seat i + 1. Return the seat, or 0.
    static int whereIsChit(int n, int s, long t, String dirs) {
        int at = s - 1;
        while (t > 0) {
            int to = at + (dirs.charAt(at) == 'R' ? 1 : -1);
            if (to < 0 || to >= n) return 0;
            if (dirs.charAt(to) != dirs.charAt(at)) return (t % 2 == 1 ? to : at) + 1;
            at = to;
            t--;  // viz: pass
        }
        return at + 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), s = in.nextInt();
        long t = in.nextLong();
        String dirs = in.next();
        System.out.println(whereIsChit(n, s, t, dirs));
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
