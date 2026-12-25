import java.io.*;
import java.util.*;

public class Main {
    static int longestBlock(int n, int c, int limit, int[] a, int[] d) {
        HashMap<Integer, Integer> plays = new HashMap<>();
        long total = 0;
        int left = 0, best = 0;
        for (int right = 0; right < n; right++) {
            int x = a[right];
            plays.merge(x, 1, Integer::sum);
            total += d[right];
            while (plays.get(x) > c || total > limit) {
                plays.merge(a[left], -1, Integer::sum);
                total -= d[left];
                left++;
            }
            best = Math.max(best, right - left + 1);  // viz: add
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), c = in.nextInt(), limit = in.nextInt();
        int[] a = new int[n];
        int[] d = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) d[i] = in.nextInt();
        System.out.println(longestBlock(n, c, limit, a, d));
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
