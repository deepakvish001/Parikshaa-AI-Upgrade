import java.io.*;
import java.util.*;

public class Main {
    static long bestBox(int k, long[] bonus, int[] kind, long[] value) {
        int[] top = new int[bonus.length];
        Arrays.fill(top, -1);
        for (int i = 0; i < kind.length; i++) {
            int t = kind[i] - 1;
            if (top[t] < 0 || value[i] > value[top[t]]) top[t] = i;  // viz: best
        }
        long[] key = value.clone();
        for (int t = 0; t < bonus.length; t++) {
            if (top[t] >= 0) key[top[t]] += bonus[t];  // viz: add
        }
        Arrays.sort(key);
        long score = 0;
        for (int i = 0; i < k; i++) score += key[key.length - 1 - i];
        return score;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int k = in.nextInt();
        long[] bonus = new long[m];
        for (int i = 0; i < m; i++) bonus[i] = in.nextLong();
        int[] kind = new int[n];
        long[] value = new long[n];
        for (int i = 0; i < n; i++) {
            kind[i] = in.nextInt();
            value[i] = in.nextLong();
        }
        System.out.println(bestBox(k, bonus, kind, value));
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
