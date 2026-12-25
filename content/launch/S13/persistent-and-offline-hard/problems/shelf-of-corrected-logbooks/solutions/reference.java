import java.io.*;
import java.util.*;

public class Main {
    // p holds the pages of book 0, copies[j - 1] = {f, x, v} of book j. Return the book numbers in order.
    static int[] shelfOrder(int[] p, int[][] copies) {
        int n = p.length, q = copies.length, height = 0;
        while ((1 << height) < n) height++;
        int size = 1 << height;
        // nodes 1..2*size-1: the tree of book 0; then height + 1 new nodes for each copy, from its root down
        int end = 2 * size + q * (height + 1);
        int[] left = new int[end], right = new int[end], rank = new int[end], root = new int[q + 1];
        for (int i = 1; i < size; i++) {
            left[i] = 2 * i;
            right[i] = 2 * i + 1;
        }
        for (int i = 0; i < n; i++) rank[size + i] = p[i];
        root[0] = 1;
        int node = 2 * size;
        for (int j = 1; j <= q; j++) {
            int[] c = copies[j - 1];
            int old = root[c[0]];
            root[j] = node;
            for (int d = height - 1; d >= 0; d--, node++) {
                if (((c[1] - 1) >> d & 1) == 1) {
                    left[node] = left[old];
                    right[node] = node + 1;
                    old = right[old];
                } else {
                    left[node] = node + 1;
                    right[node] = right[old];
                    old = left[old];
                }
            }
            rank[node++] = c[2];  // viz: copy
        }
        final long base = 200001;  // larger than every rank
        for (int d = height - 1; d >= 0; d--) {
            int many = (1 << d) + q;
            int[] blocks = new int[many];
            long[] pairs = new long[many];
            for (int i = 0; i < 1 << d; i++) blocks[i] = (1 << d) + i;
            for (int j = 0; j < q; j++) blocks[(1 << d) + j] = 2 * size + d + j * (height + 1);
            for (int i = 0; i < many; i++) pairs[i] = rank[left[blocks[i]]] * base + rank[right[blocks[i]]];
            long[] sorted = pairs.clone();
            Arrays.sort(sorted);  // viz: level
            int kinds = 0;
            for (int i = 0; i < many; i++) if (i == 0 || sorted[i] != sorted[i - 1]) sorted[kinds++] = sorted[i];
            for (int i = 0; i < many; i++) rank[blocks[i]] = Arrays.binarySearch(sorted, 0, kinds, pairs[i]);
        }
        long[] keys = new long[q + 1];
        for (int j = 0; j <= q; j++) keys[j] = rank[root[j]] * base + j;
        Arrays.sort(keys);
        int[] order = new int[q + 1];
        for (int j = 0; j <= q; j++) order[j] = (int) (keys[j] % base);
        return order;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        int[][] copies = new int[q][3];
        for (int[] c : copies) for (int i = 0; i < 3; i++) c[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int j : shelfOrder(p, copies)) out.append(j).append(' ');
        out.setLength(out.length() - 1);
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
