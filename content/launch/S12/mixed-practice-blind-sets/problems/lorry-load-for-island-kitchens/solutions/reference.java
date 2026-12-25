import java.io.*;
import java.util.*;

public class Main {
    // Kitchen j can use crate i if bit j of c[i] is 1. Return the shortest length, or -1.
    static int shortestLoad(int[] need, int[] c) {
        int size = 1 << need.length;
        long[] want = new long[size];
        long[] have = new long[size];
        for (int group = 1; group < size; group++)
            for (int j = 0; j < need.length; j++)
                if ((group >> j & 1) == 1) want[group] += need[j];
        int lacking = size - 1, best = -1, left = 0;
        for (int right = 0; right < c.length; right++) {
            for (int group = 1; group < size; group++)
                if ((group & c[right]) != 0) {
                    if (++have[group] == want[group]) lacking--;
                }
            while (lacking == 0) {
                int length = right - left + 1;  // viz: fits
                if (best < 0 || length < best) best = length;
                for (int group = 1; group < size; group++)
                    if ((group & c[left]) != 0) {
                        if (have[group] == want[group]) lacking++;
                        have[group]--;
                    }
                left++;  // viz: drop
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] need = new int[m];
        int[] c = new int[n];
        for (int i = 0; i < m; i++) need[i] = in.nextInt();
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        System.out.println(shortestLoad(need, c));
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
