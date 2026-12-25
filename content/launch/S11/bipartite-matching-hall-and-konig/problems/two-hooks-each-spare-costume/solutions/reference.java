import java.io.*;
import java.util.*;

public class Main {
    static int root(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    // a[i], b[i] are the costumes of actor i. Return {taken, spare} for every actor.
    static int[][] dressActors(int n, int[] a, int[] b) {
        int[] parent = new int[n + 1], size = new int[n + 1];
        boolean[] full = new boolean[n + 1];
        for (int i = 0; i <= n; i++) {
            parent[i] = i;
            size[i] = 1;
        }
        int spare = n;
        int[][] out = new int[a.length][];
        for (int i = 0; i < a.length; i++) {
            int p = root(parent, a[i]), q = root(parent, b[i]);
            int taken = 1;
            if (p == q) {
                if (full[p]) {
                    taken = 0;
                } else {
                    full[p] = true;
                    spare -= size[p];
                }
            } else if (full[p] && full[q]) {
                taken = 0;
            } else {
                if (size[p] < size[q]) {
                    int t = p;
                    p = q;
                    q = t;
                }
                if (full[p]) spare -= size[q];
                else if (full[q]) spare -= size[p];
                parent[q] = p;
                size[p] += size[q];
                full[p] = full[p] || full[q];
            }
            out[i] = new int[] {taken, spare};  // viz: actor
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[m], b = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (int[] r : dressActors(n, a, b)) text.append(r[0]).append(' ').append(r[1]).append('\n');
        System.out.print(text);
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
