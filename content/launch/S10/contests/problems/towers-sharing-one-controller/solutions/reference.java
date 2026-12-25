import java.io.*;
import java.util.*;

public class Main {
    static int common(int x, int y) {
        while (y != 0) {
            int t = x % y;
            x = y;
            y = t;
        }
        return x;
    }

    // Return {length of the longest good stretch, number of good stretches}.
    static long[] sharedGroups(int n, int[] a) {
        int[][] table = new int[17][];
        table[0] = a;
        for (int k = 1, half = 1; 2 * half <= n; k++, half *= 2) {
            table[k] = new int[table[k - 1].length - half];
            for (int i = 0; i < table[k].length; i++) table[k][i] = common(table[k - 1][i], table[k - 1][i + half]);
        }
        int left = 0, longest = 0;
        long total = 0;
        for (int right = 0; right < n; right++) {
            int len;
            while (true) {
                len = right - left + 1;
                int k = 31 - Integer.numberOfLeadingZeros(len);
                int g = common(table[k][left], table[k][right - (1 << k) + 1]);
                if (g >= len) break;
                left++;
            }
            total += len;  // viz: grow
            longest = Math.max(longest, len);
        }
        return new long[] {longest, total};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        long[] answer = sharedGroups(n, a);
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
