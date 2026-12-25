import java.io.*;
import java.util.*;

public class Main {
    static int size;
    static int[] tree, lazy;

    static void addFrom(int left, int d) {
        int v = size + left;
        tree[v] += d;
        while (v > 1) {
            if ((v & 1) == 0) {
                tree[v + 1] += d;
                lazy[v + 1] += d;
            }
            v /= 2;
            tree[v] = Math.max(tree[2 * v], tree[2 * v + 1]) + lazy[v];
        }
    }

    static int mostBroken(int total, int gap, int[] a, int[] b) {
        size = 1;
        while (size < total) size *= 2;
        int n = a.length;
        int[] startHead = new int[total + 1], endHead = new int[total + 1];
        int[] startNext = new int[n + 1], endNext = new int[n + 1];
        int[] diff = new int[total + 1], cover = new int[total];
        tree = new int[2 * size];
        lazy = new int[2 * size];
        for (int i = 0; i < n; i++) {
            int left = a[i] + 1, right = total - b[i] - 1;
            if (left > right) continue;
            startNext[i + 1] = startHead[left];
            startHead[left] = i + 1;
            endNext[i + 1] = endHead[right + 1];
            endHead[right + 1] = i + 1;
            diff[left]++;
            diff[right + 1]--;
        }
        for (int x = 1; x < total; x++) {
            cover[x] = cover[x - 1] + diff[x];
            tree[size + x] = cover[x];
        }
        for (int v = size - 1; v > 0; v--) tree[v] = Math.max(tree[2 * v], tree[2 * v + 1]);
        int best = 0;
        for (int x = 1; x < total; x++) {
            for (int i = startHead[x]; i > 0; i = startNext[i]) addFrom(a[i - 1] + 1, -1);
            for (int i = endHead[x]; i > 0; i = endNext[i]) addFrom(a[i - 1] + 1, 1);
            if (x > gap) {
                int v = size + x - gap, other = tree[v];
                while (v > 1) {
                    if ((v & 1) == 1) other = Math.max(other, tree[v - 1]);
                    v /= 2;
                    other += lazy[v];
                }
                best = Math.max(best, cover[x] + other);
            }
            int here = best;  // viz: point
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), total = in.nextInt(), gap = in.nextInt();
        int[] a = new int[n], b = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(mostBroken(total, gap, a, b));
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
