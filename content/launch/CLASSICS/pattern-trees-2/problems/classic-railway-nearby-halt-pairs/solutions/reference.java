import java.io.*;
import java.util.*;

public class Main {
    // left[i] and right[i] are the next stations of station i, 0 for none. Return the number of close pairs.
    static long leafPairs(int n, int d, int[] left, int[] right) {
        int[][] far = new int[n + 1][d];
        long pairs = 0;
        for (int node = n; node >= 1; node--) {
            if (left[node] == 0 && right[node] == 0) {
                far[node][0] = 1;  // viz: halt
                continue;
            }
            int[] one = far[left[node]];
            int[] two = far[right[node]];
            for (int k = 0; k + 1 < d; k++) far[node][k + 1] = one[k] + two[k];
            long found = 0;
            for (int a = 0; a + 1 < d; a++)
                for (int b = 0; a + b + 2 <= d; b++) found += (long) one[a] * two[b];
            pairs += found;  // viz: join
        }
        return pairs;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int d = in.nextInt();
        int[] left = new int[n + 1], right = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            left[i] = in.nextInt();
            right[i] = in.nextInt();
        }
        System.out.println(leafPairs(n, d, left, right));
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
