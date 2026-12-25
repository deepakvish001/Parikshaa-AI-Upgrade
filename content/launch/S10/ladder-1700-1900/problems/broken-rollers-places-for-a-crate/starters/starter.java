import java.io.*;
import java.util.*;

public class Main {
    static int n, runs, rollers;
    static int[] parent, length, howMany, total;

    static int find(int v) {
        while (parent[v] != v) {
            parent[v] = parent[parent[v]];
            v = parent[v];
        }
        return v;
    }

    static void note(int len, int sign) {
        runs += sign;
        rollers += sign * len;
        for (int i = len; i <= n; i += i & -i) {
            howMany[i] += sign;
            total[i] += sign * len;
        }
    }

    static void join(int v) {
        parent[v] = v;
        length[v] = 1;
        for (int side = v - 1; side <= v + 1; side += 2) {
            if (side < 1 || side > n || parent[side] == 0) continue;
            int other = find(side);
            note(length[other], -1);
            parent[other] = v;
            length[v] += length[other];
        }
        note(length[v], 1);
    }

    static int[] countPlaces(int size, int[] breaks, int[][] asks) {
        // TODO: your code here
        return new int[asks.length];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
