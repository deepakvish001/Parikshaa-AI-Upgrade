import java.io.*;
import java.util.*;

public class Main {
    // s: the garland, lim: 26 limits, cost: one cost per flower. Return the smallest total cost.
    static long trimCost(String s, int[] lim, int[] cost) {
        long total = 0;
        int[] rest = new int[s.length()];
        int m = 0;
        for (int i = 0; i < s.length(); i++) {
            if (lim[s.charAt(i) - 'a'] == 0) {
                total += cost[i];  // viz: cut
            } else {
                rest[m++] = i;  // viz: keep
            }
        }
        int start = 0;
        while (start < m) {
            int end = start;
            while (end < m && s.charAt(rest[end]) == s.charAt(rest[start])) end++;
            int extra = end - start - lim[s.charAt(rest[start]) - 'a'];
            if (extra > 0) {
                int[] block = new int[end - start];
                for (int k = start; k < end; k++) block[k - start] = cost[rest[k]];
                java.util.Arrays.sort(block);
                for (int k = 0; k < extra; k++) total += block[k];
            }
            start = end;  // viz: block
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        int[] lim = new int[26];
        for (int i = 0; i < 26; i++) lim[i] = in.nextInt();
        int[] cost = new int[s.length()];
        for (int i = 0; i < s.length(); i++) cost[i] = in.nextInt();
        System.out.println(trimCost(s, lim, cost));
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
