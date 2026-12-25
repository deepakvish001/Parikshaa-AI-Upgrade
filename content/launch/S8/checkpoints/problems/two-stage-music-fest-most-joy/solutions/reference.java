import java.io.*;
import java.util.*;

public class Main {
    static int upTo(int[] ends, int size, int limit) {
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (ends[mid] <= limit) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    // Each show is {stage, start, end, joy}. Return the largest total joy.
    static int bestJoy(int[][] shows, int w) {
        Arrays.sort(shows, (a, b) -> Integer.compare(a[2], b[2]));
        int n = shows.length;
        int[][] ends = new int[2][n];
        int[][] top = new int[2][n + 1];
        int[] size = new int[2];
        for (int[] show : shows) {
            int mine = show[0] - 1, start = show[1];
            int same = top[mine][upTo(ends[mine], size[mine], start)];
            int other = top[1 - mine][upTo(ends[1 - mine], size[1 - mine], start - w)];
            int total = show[3] + Math.max(same, other);  // viz: show
            ends[mine][size[mine]] = show[2];
            top[mine][size[mine] + 1] = Math.max(top[mine][size[mine]], total);
            size[mine]++;
        }
        return Math.max(top[0][size[0]], top[1][size[1]]);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), w = in.nextInt();
        int[][] shows = new int[n][4];
        for (int[] s : shows) for (int j = 0; j < 4; j++) s[j] = in.nextInt();
        System.out.println(bestJoy(shows, w));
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
