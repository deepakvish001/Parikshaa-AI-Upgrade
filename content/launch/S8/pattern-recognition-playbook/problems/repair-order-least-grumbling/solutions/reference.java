import java.io.*;
import java.util.*;

public class Main {
    static long leastGrumbling(int[] t, int[] w) {
        int[][] jobs = new int[t.length][];
        long after = 0;
        for (int i = 0; i < t.length; i++) {
            jobs[i] = new int[] {t[i], w[i]};
            after += w[i];
        }
        Arrays.sort(jobs, (a, b) -> Integer.compare(a[0] * b[1], b[0] * a[1]));
        long clock = 0, total = 0, best = 0;
        for (int[] job : jobs) {
            int minutes = job[0], weight = job[1];
            clock += minutes;
            after -= weight;
            total += weight * clock;
            best = Math.max(best, weight * clock + minutes * after);  // viz: phone
        }
        return total - best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] t = new int[n], w = new int[n];
        for (int i = 0; i < n; i++) {
            t[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        System.out.println(leastGrumbling(t, w));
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
