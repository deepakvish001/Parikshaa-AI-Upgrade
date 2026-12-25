import java.io.*;
import java.util.*;

public class Main {
    static int rows, cols, best;
    static int[] height = new int[16];

    static void fill(int used) {
        if (used >= best) return;
        int low = rows;
        int left = 0;
        for (int i = 0; i < cols; i++) {
            if (height[i] < low) {
                low = height[i];
                left = i;
            }
        }
        if (low == rows) {
            best = used;
            return;
        }
        if (used + 1 >= best) return;
        int widest = 1;
        while (left + widest < cols && widest < rows - low && height[left + widest] == low) widest++;
        for (int side = widest; side >= 1; side--) {
            for (int i = left; i < left + side; i++) height[i] = low + side;
            fill(used + 1);  // viz: put
            for (int i = left; i < left + side; i++) height[i] = low;
        }
    }

    // Return the fewest square posters that cover an n by m wall exactly.
    static int fewestPosters(int n, int m) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
