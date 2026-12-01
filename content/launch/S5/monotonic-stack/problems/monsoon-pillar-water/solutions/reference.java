import java.io.*;
import java.util.*;

public class Main {
    // Total units of water that stand on top of the pillars after the rain.
    // The stack holds pillars that can still be the left wall of a pool; heights never go up
    // from bottom to top. When a taller pillar i comes, the pillar on top is the floor of a
    // dip: fill one flat layer above it, between the new top (left wall) and i (right wall).
    static long trappedWater(int[] h) {
        long water = 0;  // up to about 10^11: needs a long
        int[] st = new int[h.length];
        int top = -1;
        for (int i = 0; i < h.length; i++) {
            while (top >= 0 && h[st[top]] < h[i]) {
                int bottom = st[top--];
                if (top < 0) break;  // no wall on the left: the water runs off
                int left = st[top];
                long width = i - left - 1;
                long depth = Math.min(h[left], h[i]) - h[bottom];
                water += width * depth;  // viz: layer
            }
            st[++top] = i;  // viz: push
        }
        return water;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] h = new int[n];
            for (int i = 0; i < n; i++) h[i] = in.nextInt();
            out.append(trappedWater(h)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
