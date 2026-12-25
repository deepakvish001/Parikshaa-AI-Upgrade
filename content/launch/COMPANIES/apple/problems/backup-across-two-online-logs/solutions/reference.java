import java.io.*;
import java.util.*;

public class Main {
    // a, b: {start, end} windows in time order.
    static int finishMinute(int[][] a, int[][] b, int setup, int need) {
        int left = need;
        int i = 0, j = 0;
        while (i < a.length && j < b.length) {
            int low = Math.max(a[i][0], b[j][0]);
            int high = Math.min(a[i][1], b[j][1]);
            int useful = high - low - setup;  // viz: meet
            if (useful >= left) return low + setup + left;  // viz: done
            if (useful > 0) left -= useful;
            if (a[i][1] < b[j][1]) i++;
            else j++;
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), setup = in.nextInt(), need = in.nextInt();
        int[][] a = new int[n][2];
        int[][] b = new int[m][2];
        for (int[] w : a) { w[0] = in.nextInt(); w[1] = in.nextInt(); }
        for (int[] w : b) { w[0] = in.nextInt(); w[1] = in.nextInt(); }
        System.out.println(finishMinute(a, b, setup, need));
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
