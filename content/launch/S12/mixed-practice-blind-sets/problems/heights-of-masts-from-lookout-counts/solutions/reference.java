import java.io.*;
import java.util.*;

public class Main {
    // v[0..n-1] are the reports from left to right. Return n heights, or an empty array if impossible.
    static int[] mastHeights(int n, int[] v) {
        if (v[n - 1] != 0) return new int[0];
        for (int i = 0; i + 1 < n; i++)
            if (v[i] < 1 || v[i] > v[i + 1] + 1) return new int[0];
        int[] height = new int[n];
        Arrays.fill(height, 1);
        int[] pile = new int[n];
        int size = 0;
        for (int i = n - 1; i > 0; i--) {
            int hidden = size + 1 - v[i - 1];
            while (hidden-- > 0) {
                int low = height[pile[--size]];
                height[i] = Math.max(height[i], low);
                if (size > 0) height[pile[size - 1]] = Math.max(height[pile[size - 1]], low + 1);
            }
            pile[size++] = i;  // viz: push
        }
        while (size > 0) {
            int low = height[pile[--size]];
            if (size > 0) height[pile[size - 1]] = Math.max(height[pile[size - 1]], low + 1);
        }
        return height;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] v = new int[n];
        for (int i = 0; i < n; i++) v[i] = in.nextInt();
        int[] height = mastHeights(n, v);
        StringBuilder out = new StringBuilder();
        if (height.length == 0) out.append(-1);
        for (int i = 0; i < height.length; i++) out.append(i > 0 ? " " : "").append(height[i]);
        System.out.println(out);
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
