import java.io.*;
import java.util.*;

public class Main {
    // Return {number of mirror pieces, length of the longest one}.
    static long[] bannerMirrors(char[] letters, long[] lengths) {
        int m = letters.length;
        long[] pre = new long[m + 1];
        for (int i = 0; i < m; i++) pre[i + 1] = pre[i] + lengths[i];
        int[] d = new int[m];
        int left = 0, right = 0;
        long total = 0, longest = 0;
        for (int i = 0; i < m; i++) {
            int r = i < right ? Math.min(d[left + right - i], right - i) : 0;
            while (i - r - 1 >= 0 && i + r + 1 < m && letters[i - r - 1] == letters[i + r + 1]
                    && lengths[i - r - 1] == lengths[i + r + 1]) r++;
            d[i] = r;
            if (i + r > right) { left = i - r; right = i + r; }
            long extra = pre[i + r + 1] - pre[i + 1];
            int a = i - r - 1, b = i + r + 1;
            if (a >= 0 && b < m && letters[a] == letters[b]) extra += Math.min(lengths[a], lengths[b]);
            total += lengths[i] * (lengths[i] + 1) / 2 + extra;
            longest = Math.max(longest, lengths[i] + 2 * extra);  // viz: run
        }
        return new long[] {total, longest};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        char[] letters = new char[m];
        long[] lengths = new long[m];
        for (int i = 0; i < m; i++) {
            letters[i] = in.next().charAt(0);
            lengths[i] = in.nextLong();
        }
        long[] answer = bannerMirrors(letters, lengths);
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
