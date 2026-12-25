import java.io.*;
import java.util.*;

public class Main {
    static int[] parent, flip;

    static int[] findRoot(int x) {
        int parity = 0;
        while (parent[x] != x) {
            if (parent[parent[x]] != parent[x]) {
                flip[x] ^= flip[parent[x]];
                parent[x] = parent[parent[x]];
            }
            parity ^= flip[x];
            x = parent[x];
        }
        return new int[] {x, parity};
    }
    // Bird i stays from a[i] to b[i] (over the new year if b[i] < a[i]). Return the ways modulo 1000000007.
    static int countRingings(int n, int D, int[] a, int[] b) {
        List<int[]> pieces = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            if (a[i] <= b[i]) {
                pieces.add(new int[] {a[i], b[i], i});
            } else {
                pieces.add(new int[] {a[i], D, i});
                pieces.add(new int[] {1, b[i], i});
            }
        }
        pieces.sort((x, y) -> x[0] != y[0] ? Integer.compare(x[0], y[0]) : Integer.compare(x[1], y[1]));
        parent = new int[n];
        flip = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        int groups = n;
        List<int[]> present = new ArrayList<>();
        for (int[] piece : pieces) {
            int start = piece[0], end = piece[1], bird = piece[2];
            present.removeIf(p -> p[0] < start);  // viz: piece
            if (present.size() >= 2) return 0;
            if (!present.isEmpty()) {
                int[] u = findRoot(bird);
                int[] v = findRoot(present.get(0)[1]);
                if (u[0] != v[0]) {
                    parent[u[0]] = v[0];
                    flip[u[0]] = u[1] ^ v[1] ^ 1;
                    groups--;
                } else if (u[1] == v[1]) {
                    return 0;
                }
            }
            present.add(new int[] {end, bird});
        }
        long ways = 1;
        for (int i = 0; i < groups; i++) ways = ways * 2 % 1000000007;
        return (int) ways;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), D = in.nextInt();
        int[] a = new int[n], b = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(countRingings(n, D, a, b));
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
