import java.io.*;
import java.util.*;

public class Main {
    // Return {kept, top code, levels}.
    static int[] cleanUp(int n, int[] val, int[] left, int[] right, int lo, int hi) {
        int kept = 0, top = -1, levels = 0, size = 1;
        int[] nodes = new int[n + 1], counts = new int[n + 1];
        nodes[0] = 1;
        while (size > 0) {
            size--;
            int node = nodes[size], above = counts[size];
            boolean inside = lo <= val[node] && val[node] <= hi;  // viz: visit
            if (inside) {
                kept++;
                if (above == 0) top = val[node];
                above++;
                levels = Math.max(levels, above);
            }
            if (left[node] != 0) {
                nodes[size] = left[node];
                counts[size++] = above;
            }
            if (right[node] != 0) {
                nodes[size] = right[node];
                counts[size++] = above;
            }
        }
        return new int[] {kept, top, levels};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] val = new int[n + 1], left = new int[n + 1], right = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            val[i] = in.nextInt();
            left[i] = in.nextInt();
            right[i] = in.nextInt();
        }
        int lo = in.nextInt(), hi = in.nextInt();
        int[] answer = cleanUp(n, val, left, right, lo, hi);
        System.out.println(answer[0] + " " + answer[1] + " " + answer[2]);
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
