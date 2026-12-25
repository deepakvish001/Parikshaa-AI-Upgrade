import java.io.*;
import java.util.*;

public class Main {
    // right[i] and down[i] are strings of the signs = ! . Return the count modulo 10^9 + 7.
    static int plantingWays(int n, int m, long k, String[] right, String[] down) {
        final long mod = 1000000007L;
        k %= mod;
        // a state has 3 bits for the label of each column, 0 = forgotten; slot gives its place in the list
        int[] slot = new int[1 << (3 * m)];
        Arrays.fill(slot, -1);
        int[] states = new int[5000], nextStates = new int[5000];
        long[] ways = new long[5000], nextWays = new long[5000];
        int size = 1;
        ways[0] = 1;
        int[] label = new int[m], name = new int[9];
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) {
                char leftSign = j > 0 ? right[i].charAt(j - 1) : '.', upSign = i > 0 ? down[i - 1].charAt(j) : '.';
                boolean dropLeft = j > 1 && (i == n - 1 || down[i].charAt(j - 1) != '=');
                boolean dropHere = j == m - 1 && (i == n - 1 || down[i].charAt(j) == '.');
                int nextSize = 0;
                for (int s = 0; s < size; s++) {
                    int d = 0;
                    for (int c = 0; c < m; c++) {
                        label[c] = states[s] >> (3 * c) & 7;
                        d = Math.max(d, label[c]);
                    }
                    for (int x = 1; x <= d + 1; x++) {
                        if (leftSign != '.' && (x == label[j - 1]) != (leftSign == '=')) continue;
                        if (upSign != '.' && (x == label[j]) != (upSign == '=')) continue;
                        long add = x <= d ? ways[s] : ways[s] * ((k - d + mod) % mod) % mod;
                        Arrays.fill(name, 0);
                        int used = 0, to = 0;
                        for (int c = 0; c < m; c++) {
                            int y = c == j ? x : label[c];
                            if ((c == j - 1 && dropLeft) || (c == j && dropHere)) y = 0;
                            if (y > 0 && name[y] == 0) name[y] = ++used;
                            to |= name[y] << (3 * c);
                        }
                        if (slot[to] < 0) {
                            slot[to] = nextSize;
                            nextStates[nextSize] = to;
                            nextWays[nextSize++] = 0;
                        }
                        nextWays[slot[to]] = (nextWays[slot[to]] + add) % mod;
                    }
                }
                for (int s = 0; s < nextSize; s++) slot[nextStates[s]] = -1;
                int[] t = states;
                states = nextStates;  // viz: pit
                nextStates = t;
                long[] w = ways;
                ways = nextWays;
                nextWays = w;
                size = nextSize;
            }
        }
        long total = 0;
        for (int s = 0; s < size; s++) total += ways[s];
        return (int) (total % mod);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long k = in.nextLong();
        String[] right = new String[n], down = new String[n - 1];
        for (int i = 0; i < n; i++) right[i] = m > 1 ? in.next() : "";
        for (int i = 0; i < n - 1; i++) down[i] = in.next();
        System.out.println(plantingWays(n, m, k, right, down));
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
