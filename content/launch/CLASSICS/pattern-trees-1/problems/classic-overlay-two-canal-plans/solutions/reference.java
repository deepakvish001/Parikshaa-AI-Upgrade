import java.io.*;
import java.util.*;

public class Main {
    // Node 0 means "no node". Return the root of the merged tree.
    static int mergeTrees(int[] val, int[] left, int[] right, int a, int b) {
        if (a == 0) return b;
        if (b == 0) return a;
        int[] first = new int[val.length];
        int[] second = new int[val.length];
        int top = 0;
        first[top] = a;
        second[top++] = b;
        while (top > 0) {
            top--;
            int x = first[top], y = second[top];
            val[x] += val[y];  // viz: add
            if (left[x] == 0) {
                left[x] = left[y];  // viz: take
            } else if (left[y] != 0) {
                first[top] = left[x];
                second[top++] = left[y];
            }
            if (right[x] == 0) {
                right[x] = right[y];
            } else if (right[y] != 0) {
                first[top] = right[x];
                second[top++] = right[y];
            }
        }
        return a;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int size = 40001;
        int[] val = new int[size], left = new int[size], right = new int[size];
        int[] roots = new int[2];
        int used = 0;
        for (int t = 0; t < 2; t++) {
            int k = in.nextInt();
            int base = used;
            roots[t] = k > 0 ? base + 1 : 0;
            for (int i = 0; i < k; i++) {
                used++;
                val[used] = in.nextInt();
                int l = in.nextInt(), r = in.nextInt();
                left[used] = l > 0 ? base + l : 0;
                right[used] = r > 0 ? base + r : 0;
            }
        }
        int root = mergeTrees(val, left, right, roots[0], roots[1]);
        int[] order = new int[size];
        int count = 0;
        if (root != 0) order[count++] = root;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < count; i++) {
            int node = order[i];
            int l = 0, r = 0;
            if (left[node] != 0) { order[count++] = left[node]; l = count; }
            if (right[node] != 0) { order[count++] = right[node]; r = count; }
            out.append(val[node]).append(' ').append(l).append(' ').append(r).append('\n');
        }
        System.out.println(count);
        System.out.print(out);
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
