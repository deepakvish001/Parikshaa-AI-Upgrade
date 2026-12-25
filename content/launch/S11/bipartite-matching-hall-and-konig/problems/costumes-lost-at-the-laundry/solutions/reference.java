import java.io.*;
import java.util.*;

public class Main {
    static int[][] rows;
    static int[] ownerOf;
    static boolean[] seenAt;

    static boolean place(int x, int holder) {
        for (int y : rows[x]) {
            if (seenAt[y]) continue;
            seenAt[y] = true;
            if (ownerOf[y] < 0 || place(ownerOf[y], ownerOf[y])) {
                ownerOf[y] = holder;
                return true;
            }
        }
        return false;
    }
    // pairs[i] = {actor, costume} from 1. Return the largest safe t, or -1.
    static int safeLosses(int a, int b, int[][] pairs) {
        int[] degree = new int[a];
        for (int[] p : pairs) degree[p[0] - 1]++;
        rows = new int[a][];
        for (int x = 0; x < a; x++) rows[x] = new int[degree[x]];
        for (int[] p : pairs) rows[p[0] - 1][--degree[p[0] - 1]] = p[1] - 1;
        ownerOf = new int[b];
        Arrays.fill(ownerOf, -1);
        seenAt = new boolean[b];
        for (int x = 0; x < a; x++) {
            Arrays.fill(seenAt, false);
            if (!place(x, x)) return -1;
        }
        int best = b;
        for (int x = 0; x < a; x++) {
            int[] saved = ownerOf.clone();
            int extra = 0;
            while (extra < best) {
                Arrays.fill(seenAt, false);
                if (!place(x, x)) break;
                extra++;  // viz: copy
            }
            best = extra;  // viz: best
            ownerOf = saved;
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int a = in.nextInt(), b = in.nextInt(), k = in.nextInt();
        int[][] pairs = new int[k][2];
        for (int[] p : pairs) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        System.out.println(safeLosses(a, b, pairs));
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
