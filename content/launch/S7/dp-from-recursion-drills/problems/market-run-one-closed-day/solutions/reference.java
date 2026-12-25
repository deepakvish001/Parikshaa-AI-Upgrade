import java.io.*;
import java.util.*;

public class Main {
    static int bestRun(int[] days, int f) {
        int plain = days[0], shut = -1000000000, best = days[0];
        for (int i = 1; i < days.length; i++) {
            int x = days[i];
            shut = Math.max(shut + x, plain - f);
            plain = Math.max(x, plain + x);
            best = Math.max(best, Math.max(plain, shut));  // viz: day
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), f = in.nextInt();
        int[] days = new int[n];
        for (int i = 0; i < n; i++) days[i] = in.nextInt();
        System.out.println(bestRun(days, f));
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
