import java.io.*;
import java.util.*;

public class Main {
    static boolean fits(long[] rows, long x, long y) {
        long running = 0, k = 0;
        int i = 0, e = 0;
        long[] extra = {Math.min(x, y), Math.max(x, y)};
        while (i < rows.length || e < 2) {
            long points;
            if (e < 2 && (i >= rows.length || extra[e] <= rows[i])) points = extra[e++];
            else points = rows[i++];
            running += points;
            k++;
            if (running < k * (k - 1)) return false;
        }
        return true;
    }

    // Return {smallest, largest} points of team A, or null when impossible.
    static long[] smudgedRange(int n, long[] known) {
        Arrays.sort(known);
        long total = 0;
        for (long points : known) {
            total += points;  // viz: add
        }
        long rest = (long) n * (n - 1) - total;
        if (rest < 0 || !fits(known, rest / 2, rest - rest / 2)) return null;
        long lo = 0, hi = rest / 2;
        while (lo < hi) {
            long mid = (lo + hi) / 2;  // viz: try
            if (fits(known, mid, rest - mid)) hi = mid;
            else lo = mid + 1;
        }
        return new long[] {lo, rest - lo};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] known = new long[n - 2];
        for (int i = 0; i < n - 2; i++) known[i] = in.nextLong();
        long[] answer = smudgedRange(n, known);
        if (answer == null) System.out.println(-1);
        else System.out.println(answer[0] + " " + answer[1]);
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
