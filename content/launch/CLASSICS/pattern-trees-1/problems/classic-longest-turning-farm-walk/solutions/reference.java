import java.io.*;
import java.util.*;

public class Main {
    // left[i] and right[i] are the junctions below i, 0 for none. Return the number of steps.
    static int longestZigzag(int n, int[] left, int[] right) {
        int[] came = new int[n + 1], run = new int[n + 1], order = new int[n + 1];
        int size = 0, best = 0;
        order[size++] = 1;
        for (int i = 0; i < size; i++) {
            int node = order[i];
            for (int side = 1; side <= 2; side++) {
                int child = side == 1 ? left[node] : right[node];
                if (child != 0) {
                    came[child] = side;
                    run[child] = came[node] == side ? 1 : run[node] + 1;  // viz: step
                    best = Math.max(best, run[child]);
                    order[size++] = child;
                }
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] left = new int[n + 1], right = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            left[i] = in.nextInt();
            right[i] = in.nextInt();
        }
        System.out.println(longestZigzag(n, left, right));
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
