import java.io.*;
import java.util.*;

public class Main {
    static int[][] fits, fans;
    static int[] mine, owner;
    static boolean[] locked, seen;

    static boolean place(int x) {
        for (int c : fits[x]) {
            if (locked[c] || seen[c]) continue;
            seen[c] = true;
            if (owner[c] == 0 || place(owner[c])) {
                owner[c] = x;
                mine[x] = c;
                return true;
            }
        }
        return false;
    }

    static int[][] group(int size, int[][] pairs, int from) {
        int[] count = new int[size];
        for (int[] p : pairs) count[p[from]]++;
        int[][] rows = new int[size][];
        for (int i = 0; i < size; i++) rows[i] = new int[count[i]];
        for (int[] p : pairs) rows[p[from]][--count[p[from]]] = p[1 - from];
        for (int[] row : rows) java.util.Arrays.sort(row);
        return rows;
    }

    // pairs holds {x, c}, numbered from 1. Return n costume numbers.
    static int[] castBySeniority(int n, int m, int[][] pairs) {
        fits = group(n + 1, pairs, 0);
        fans = group(m + 1, pairs, 1);
        mine = new int[n + 1];
        owner = new int[m + 1];
        locked = new boolean[m + 1];
        for (int x = 1; x <= n; x++) {
            seen = new boolean[m + 1];
            place(x);
        }
        for (int i = 1; i <= n; i++) {
            int old = mine[i];
            boolean[] movable = new boolean[n + 1];
            boolean idle = false;
            if (old != 0) {
                int[] todo = new int[2 * m + 2];
                int size = 0;
                for (int c = 1; c <= m; c++)
                    if (owner[c] == 0) todo[size++] = c;
                todo[size++] = old;
                for (int h = 0; h < size; h++) {
                    int d = todo[h];
                    for (int j : fans[d]) {
                        if (j <= i || movable[j] || mine[j] == d) continue;
                        movable[j] = true;
                        if (mine[j] != 0) todo[size++] = mine[j];
                        else idle = true;
                    }
                }
            }
            for (int c : fits[i]) {
                if (locked[c]) continue;
                if (old != 0 && c >= old) break;
                int j = owner[c];
                if (old == 0 || j == 0 || idle || movable[j]) {
                    if (old != 0) owner[old] = 0;
                    if (j != 0) mine[j] = 0;
                    owner[c] = i;
                    mine[i] = c;
                    locked[c] = true;
                    if (old != 0 && j != 0) {
                        seen = new boolean[m + 1];
                        for (int f = i + 1; f <= n; f++)
                            if (mine[f] == 0 && place(f)) break;
                    }
                    break;
                }
            }
            if (mine[i] != 0) locked[mine[i]] = true;
            int now = mine[i];  // viz: fix
        }
        return java.util.Arrays.copyOfRange(mine, 1, n + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[][] pairs = new int[k][2];
        for (int[] p : pairs) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        int[] answer = castBySeniority(n, m, pairs);
        int dressed = 0;
        StringBuilder text = new StringBuilder();
        for (int c : answer) {
            if (c != 0) dressed++;
            text.append(c).append(' ');
        }
        System.out.println(dressed);
        System.out.println(text.toString().trim());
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
