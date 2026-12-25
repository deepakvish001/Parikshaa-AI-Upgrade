import java.io.*;
import java.util.*;

public class Main {
    // Return the anticlockwise turn numbers, or null if impossible.
    static List<Integer> turnWheel(int n, long m, long t) {
        long total = (long) n * (n + 1) / 2;
        long need = ((total - t) % m + m) % m;
        if (need % 2 == 1) {
            if (m % 2 == 0) return null;
            need += m;
        }
        long k = need / 2;
        if (k > total) return null;
        List<Integer> chosen = new ArrayList<>();
        for (int step = n; step >= 1; step--) {
            if (step <= k) {  // viz: pick
                chosen.add(step);
                k -= step;
            }
        }
        return chosen;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long m = in.nextLong();
        long t = in.nextLong();
        List<Integer> chosen = turnWheel(n, m, t);
        if (chosen == null) {
            System.out.println(-1);
            return;
        }
        System.out.println(chosen.size());
        StringBuilder out = new StringBuilder();
        for (int step : chosen) out.append(step).append(' ');
        if (!chosen.isEmpty()) System.out.println(out.toString().trim());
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
