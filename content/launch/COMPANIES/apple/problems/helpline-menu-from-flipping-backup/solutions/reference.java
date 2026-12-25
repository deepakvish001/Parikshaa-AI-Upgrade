import java.io.*;
import java.util.*;

public class Main {
    // saved, side: screen numbers. Return the level-by-level list.
    static int[] restoreMenu(int[] saved, int[] side) {
        int n = saved.length;
        int[] where = new int[n + 1], leftOf = new int[n + 1], rightOf = new int[n + 1];
        for (int k = 0; k < n; k++) where[side[k]] = k;
        ArrayDeque<int[]> parts = new ArrayDeque<>();
        parts.push(new int[] {0, n, 0, 0, 0});
        int at = 0;
        while (!parts.isEmpty()) {
            int[] p = parts.pop();
            int x = saved[at++];
            int k = where[x];
            if (p[3] != 0) (p[4] == 1 ? leftOf : rightOf)[p[3]] = x;  // viz: place
            int[] a = {p[0], k, p[2] + 1, x, 1};
            int[] b = {k + 1, p[1], p[2] + 1, x, 0};
            if (p[2] % 2 == 1) { int[] t = a; a = b; b = t; }
            if (b[0] < b[1]) parts.push(b);
            if (a[0] < a[1]) parts.push(a);
        }
        int[] order = new int[n];
        order[0] = saved[0];
        int size = 1;
        for (int i = 0; i < size; i++) {
            int x = order[i];
            if (leftOf[x] != 0) order[size++] = leftOf[x];
            if (rightOf[x] != 0) order[size++] = rightOf[x];
        }
        return order;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] saved = new int[n], side = new int[n];
        for (int i = 0; i < n; i++) saved[i] = in.nextInt();
        for (int i = 0; i < n; i++) side[i] = in.nextInt();
        int[] order = restoreMenu(saved, side);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(order[i]).append(i + 1 < n ? " " : "\n");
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
