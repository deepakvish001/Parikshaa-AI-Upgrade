import java.io.*;
import java.util.*;

public class Main {
    static int rootOf(int[] up, int x) {
        while (up[x] != x) {
            up[x] = up[up[x]];
            x = up[x];
        }
        return x;
    }

    static long cheapestNetwork(int n, int[][] offers) {
        int[] group = new int[n + 1], skip = new int[n + 1];
        for (int i = 0; i <= n; i++) group[i] = skip[i] = i;
        java.util.Arrays.sort(offers, (p, r) -> Integer.compare(p[4], r[4]));
        long total = 0;
        int parts = n;
        for (int[] offer : offers) {
            int w = offer[4];
            for (int block = 0; block < 4; block += 2) {
                int left = offer[block], right = offer[block + 1];
                for (int i = rootOf(skip, left); i < right; i = rootOf(skip, i + 1)) {
                    int x = rootOf(group, i), y = rootOf(group, i + 1);
                    if (x != y) {
                        group[x] = y;
                        total += w;  // viz: join
                        parts--;
                    }
                    skip[i] = i + 1;
                }
            }
            int x = rootOf(group, offer[0]), y = rootOf(group, offer[2]);
            if (x != y) {
                group[x] = y;
                total += w;
                parts--;
            }
        }
        return parts == 1 ? total : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[][] offers = new int[q][5];
        for (int i = 0; i < q; i++)
            for (int j = 0; j < 5; j++) offers[i][j] = in.nextInt();
        System.out.println(cheapestNetwork(n, offers));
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
