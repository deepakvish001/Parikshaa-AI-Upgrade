import java.io.*;
import java.util.*;

public class Main {
    static int[] parent, flip;

    static int root(int x) {
        if (parent[x] == x) return x;
        int top = root(parent[x]);
        flip[x] ^= flip[parent[x]];
        parent[x] = top;
        return top;
    }
    // Return the smallest number of switches to press, or -1.
    static int fewestSwitches(int r, int c, int[] row, int[] col, int[] want) {
        int n = r + c;
        parent = new int[n];
        flip = new int[n];
        int[] size = new int[n], ones = new int[n];
        for (int v = 0; v < n; v++) {
            parent[v] = v;
            size[v] = 1;
        }
        for (int i = 0; i < row.length; i++) {
            int a = row[i] - 1, b = r + col[i] - 1;
            int x = root(a), y = root(b);
            int diff = flip[a] ^ flip[b] ^ want[i];  // viz: note
            if (x == y) {
                if (diff != 0) return -1;
                continue;
            }
            if (size[x] < size[y]) {
                int t = x;
                x = y;
                y = t;
            }
            parent[y] = x;
            flip[y] = diff;
            ones[x] += diff != 0 ? size[y] - ones[y] : ones[y];
            size[x] += size[y];
        }
        int total = 0;
        for (int v = 0; v < n; v++)
            if (parent[v] == v) total += Math.min(ones[v], size[v] - ones[v]);
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt(), k = in.nextInt();
        int[] row = new int[k], col = new int[k], want = new int[k];
        for (int i = 0; i < k; i++) {
            row[i] = in.nextInt();
            col[i] = in.nextInt();
            want[i] = in.nextInt();
        }
        System.out.println(fewestSwitches(r, c, row, col, want));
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
