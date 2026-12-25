import java.io.*;
import java.util.*;

public class Main {
    static int[] root;

    static int find(int x) {
        while (root[x] != x) {
            root[x] = root[root[x]];
            x = root[x];
        }
        return x;
    }

    // Lane i + 1 joins a[i] and b[i] with colour[i]. Return the lane numbers of a round, or an empty array.
    static int[] alternatingRound(int n, int[] a, int[] b, char[] colour) {
        int m = a.length;
        int[] red = new int[n + 1], blue = new int[n + 1], next = new int[2 * m];
        int[] reds = new int[n + 1], blues = new int[n + 1];
        java.util.Arrays.fill(red, -1);
        java.util.Arrays.fill(blue, -1);
        for (int e = 2 * m - 1; e >= 0; e--) {
            int v = e % 2 == 0 ? a[e / 2] : b[e / 2];
            int[] head = colour[e / 2] == 'R' ? red : blue;
            int[] count = colour[e / 2] == 'R' ? reds : blues;
            next[e] = head[v];
            head[v] = e;
            count[v]++;
        }
        int[] mate = new int[2 * m];
        root = new int[m];
        for (int i = 0; i < m; i++) root[i] = i;
        for (int v = 1; v <= n; v++) {
            if (reds[v] != blues[v]) return new int[0];
            for (int r = red[v], s = blue[v]; r >= 0; r = next[r], s = next[s]) {
                mate[r] = s;
                mate[s] = r;
                int x = find(r >> 1);
                root[x] = find(s >> 1);
            }
        }
        for (int v = 1; v <= n; v++) {
            int first = red[v];
            if (first < 0) continue;
            for (int r = next[first]; r >= 0; r = next[r]) {
                int x = find(r >> 1), y = find(first >> 1);
                if (x != y) {
                    int partner = mate[first], other = mate[r];
                    mate[first] = other;
                    mate[other] = first;
                    mate[r] = partner;
                    mate[partner] = r;
                    root[x] = y;
                }
            }
        }
        for (int i = 0; i < m; i++)
            if (find(i) != find(0)) return new int[0];
        int[] order = new int[m];
        int size = 0, end = 0;
        do {
            order[size++] = (end >> 1) + 1;  // viz: step
            end = mate[end ^ 1];
        } while (end != 0);
        return order;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[m], b = new int[m];
        char[] colour = new char[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
            colour[i] = in.next().charAt(0);
        }
        int[] order = alternatingRound(n, a, b, colour);
        if (order.length == 0) {
            System.out.println("NO");
        } else {
            StringBuilder out = new StringBuilder("YES\n");
            for (int i = 0; i < m; i++) out.append(order[i]).append(i + 1 < m ? ' ' : '\n');
            System.out.print(out);
        }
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
