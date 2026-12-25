import java.io.*;
import java.util.*;

public class Main {
    static int[] leastRotation(int[] d) {
        int m = d.length, i = 0, j = 1, same = 0;
        while (i < m && j < m && same < m) {
            int a = d[(i + same) % m], b = d[(j + same) % m];
            if (a == b) { same++; continue; }
            if (a > b) i += same + 1; else j += same + 1;
            if (i == j) j++;
            same = 0;
        }
        int[] out = new int[m];
        for (int t = 0; t < m; t++) out[t] = d[(Math.min(i, j) + t) % m];
        return out;
    }

    // Return the number of matching pairs of discs.
    static long matchingPairs(int k, int[][] discs) {
        TreeMap<int[], Integer> seen = new TreeMap<>((x, y) -> Arrays.compare(x, y));
        long total = 0;
        for (int[] disc : discs) {
            int m = disc.length;
            int[] diff = new int[m], turned = new int[m];
            for (int t = 0; t < m; t++) diff[t] = (disc[(t + 1) % m] - disc[t] + k) % k;  // viz: diff
            for (int t = 0; t < m; t++) turned[t] = (k - diff[m - 1 - t]) % k;
            int[] a = leastRotation(diff), b = leastRotation(turned);
            int[] name = Arrays.compare(a, b) <= 0 ? a : b;
            int group = seen.getOrDefault(name, 0);
            total += group;
            seen.put(name, group + 1);  // viz: group
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[][] discs = new int[n][];
        for (int i = 0; i < n; i++) {
            discs[i] = new int[in.nextInt()];
            for (int t = 0; t < discs[i].length; t++) discs[i][t] = in.nextInt();
        }
        System.out.println(matchingPairs(k, discs));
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
