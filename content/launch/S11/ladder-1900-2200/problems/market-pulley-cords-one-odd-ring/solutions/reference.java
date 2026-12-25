import java.io.*;
import java.util.*;

public class Main {
    static int[] parent, colour;
    static int side;

    static int root(int x) {
        side = 0;
        while (parent[x] != x) {
            side ^= colour[x];
            x = parent[x];
        }
        return x;
    }

    // cord i joins u[i] and v[i] and earns w[i]. Return the largest total earning.
    static long bestCords(int n, int[] u, int[] v, int[] w) {
        parent = new int[n + 1];
        colour = new int[n + 1];
        int[] size = new int[n + 1];
        boolean[] ring = new boolean[n + 1];
        for (int i = 0; i <= n; i++) {
            parent[i] = i;
            size[i] = 1;
        }
        long[] order = new long[u.length];
        for (int i = 0; i < u.length; i++) order[i] = (long) w[i] * 100000 + i;
        Arrays.sort(order);
        long total = 0;
        for (int j = u.length - 1; j >= 0; j--) {
            int i = (int) (order[j] % 100000);
            int a = root(u[i]), pa = side;
            int b = root(v[i]), pb = side;
            if (a == b) {
                if (ring[a] || pa != pb) continue;  // viz: skip
                ring[a] = true;
            } else {
                if (ring[a] && ring[b]) continue;
                if (size[a] < size[b]) {
                    int s = a;
                    a = b;
                    b = s;
                }
                parent[b] = a;
                colour[b] = pa ^ pb ^ 1;
                size[a] += size[b];
                ring[a] |= ring[b];
            }
            total += w[i];  // viz: take
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] u = new int[m], v = new int[m], w = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        System.out.println(bestCords(n, u, v, w));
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
