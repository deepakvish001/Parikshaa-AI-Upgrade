import java.io.*;
import java.util.*;

public class Main {
    static final int OFFSET = 1000;  // value x lives in box x + OFFSET: -1000 -> box 0, 1000 -> box 2000

    static int[] countWithOffset(int[] a) {
        int[] cnt = new int[2 * OFFSET + 1];
        for (int i = 0; i < a.length; i++) {
            int x = a[i];
            cnt[x + OFFSET]++;  // viz: count
        }
        return cnt;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] cnt = countWithOffset(a);
        StringBuilder out = new StringBuilder();
        // Walk the boxes from 0 up, so the values come out from smallest to largest.
        // Box b holds the value b - OFFSET: take the offset back off before printing.
        for (int b = 0; b < cnt.length; b++) {
            if (cnt[b] > 0) {
                int value = b - OFFSET;
                out.append(value).append(' ').append(cnt[b]).append('\n');  // viz: print
            }
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
