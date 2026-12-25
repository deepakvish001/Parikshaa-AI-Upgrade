import java.io.*;
import java.util.*;

public class Main {
    static int[] findScams(int k, String[] rule, String s) {
        int m = rule.length;
        int words = (m + 63) / 64;
        long[][] accept = new long[26][words];
        for (int i = 0; i < m; i++)
            for (int c = 0; c < rule[i].length(); c++) accept[rule[i].charAt(c) - 'a'][i >> 6] |= 1L << (i & 63);
        long[][] state = new long[k + 1][words];
        long[] spent = new long[words];
        int count = 0, first = 0;
        for (int t = 0; t < s.length(); t++) {
            long[] ok = accept[s.charAt(t) - 'a'];
            Arrays.fill(spent, 0L);
            for (int j = 0; j <= k; j++) {
                long carry = 1L;
                for (int w = 0; w < words; w++) {
                    long old = state[j][w];
                    long shifted = (old << 1) | carry;
                    carry = old >>> 63;
                    state[j][w] = (shifted & ok[w]) | spent[w];  // viz: update
                    spent[w] = shifted;
                }
            }
            if ((state[k][(m - 1) >> 6] >>> ((m - 1) & 63) & 1L) != 0) {
                count++;
                if (first == 0) first = t - m + 2;
            }
        }
        return new int[] {count, first};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int k = in.nextInt();
        String[] rule = new String[m];
        for (int i = 0; i < m; i++) rule[i] = in.next();
        int[] answer = findScams(k, rule, in.next());
        System.out.println(answer[0] + " " + answer[1]);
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
