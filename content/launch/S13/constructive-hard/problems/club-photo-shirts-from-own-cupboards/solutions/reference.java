import java.io.*;
import java.util.*;

public class Main {
    static int[][] rivals, shirts;
    static int[] wear;

    static boolean has(int[] list, int x) {
        for (int y : list) if (y == x) return true;
        return false;
    }

    // everybody linked to root without a and b, near ones first
    static int[] reach(int root, int a, int b) {
        int n = rivals.length, size = 1;
        boolean[] seen = new boolean[n];
        if (a >= 0) seen[a] = true;
        if (b >= 0) seen[b] = true;
        seen[root] = true;
        int[] order = new int[n];
        order[0] = root;
        for (int i = 0; i < size; i++) {
            for (int w : rivals[order[i]]) {
                if (!seen[w]) {
                    seen[w] = true;
                    order[size++] = w;
                }
            }
        }
        return Arrays.copyOf(order, size);
    }

    static void dress(int v) {
        for (int c : shirts[v]) {
            boolean used = false;
            for (int w : rivals[v]) used |= wear[w] == c;
            if (!used) {
                wear[v] = c;  // viz: dress
                return;
            }
        }
    }

    static int[] inward(int[] order) {
        for (int i = order.length - 1; i >= 0; i--) dress(order[i]);
        return wear;
    }

    // rivalList[i] and shirtList[i] are lists, members count from 0. Return the colours, or an empty array.
    static int[] pickShirts(int n, int[][] rivalList, int[][] shirtList) {
        rivals = rivalList;
        shirts = shirtList;
        wear = new int[n];
        for (int v = 0; v < n; v++) {
            if (shirts[v].length > rivals[v].length) return inward(reach(v, -1, -1));
        }
        for (int u = 0; u < n; u++) {
            for (int v : rivals[u]) {
                for (int c : shirts[u]) {
                    if (has(shirts[v], c)) continue;
                    wear[u] = c;
                    return inward(reach(v, u, -1));
                }
            }
        }

        // all sets are the same, and everybody has the same number of rivals
        if (rivals[0].length == n - 1) return new int[0];
        if (rivals[0].length == 2) {
            if (n % 2 == 1) return new int[0];
            for (int v : reach(0, -1, -1)) dress(v);
            return wear;
        }
        int root = -1, far = -1;
        for (int r : rivals[0]) {
            for (int u : rivals[r]) {
                if (u != 0 && !has(rivals[0], u)) {
                    root = r;
                    far = u;
                }
            }
        }
        int[] order = reach(root, 0, far);
        if (order.length == n - 2) {
            wear[0] = shirts[0][0];
            wear[far] = shirts[0][0];
            return inward(order);
        }
        for (int y : rivals[0]) {
            for (int z : rivals[0]) {
                if (y >= z || has(rivals[y], z)) continue;
                order = reach(0, y, z);
                if (order.length == n - 2) {
                    wear[y] = shirts[0][0];
                    wear[z] = shirts[0][0];
                    return inward(order);
                }
            }
        }
        return new int[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] x = new int[m], y = new int[m], size = new int[n];
        for (int i = 0; i < m; i++) {
            x[i] = in.nextInt() - 1;
            y[i] = in.nextInt() - 1;
            size[x[i]]++;
            size[y[i]]++;
        }
        int[][] rivalList = new int[n][], shirtList = new int[n][];
        for (int i = 0; i < n; i++) rivalList[i] = new int[size[i]];
        for (int i = 0; i < m; i++) {
            rivalList[x[i]][--size[x[i]]] = y[i];
            rivalList[y[i]][--size[y[i]]] = x[i];
        }
        for (int i = 0; i < n; i++) {
            shirtList[i] = new int[in.nextInt()];
            for (int j = 0; j < shirtList[i].length; j++) shirtList[i][j] = in.nextInt();
        }
        int[] answer = pickShirts(n, rivalList, shirtList);
        if (answer.length == 0) answer = new int[] {-1};
        StringBuilder out = new StringBuilder();
        for (int c : answer) out.append(c).append(' ');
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
