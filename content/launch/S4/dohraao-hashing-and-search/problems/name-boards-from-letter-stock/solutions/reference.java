import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        String name = in.next();
        long[] have = new long[26];   // have[c]: pieces of letter c in the stock
        for (int c = 0; c < 26; c++) have[c] = in.nextLong();
        long w = in.nextLong();       // blank pieces, each can become any letter
        long L = name.length();
        long[] need = new long[26];   // need[c]: letter c on 1 board
        for (int i = 0; i < name.length(); i++) need[name.charAt(i) - 'a']++;
        // x boards are possible when the letters they lack, added up, are at most w.
        // Every board uses L pieces, so x is at most (all pieces) / L.
        long total = w;
        for (long x : have) total += x;
        long lo = 0, hi = total / L, ans = 0;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            long shortBy = 0;
            for (int c = 0; c < 26; c++)
                if (need[c] * mid > have[c]) shortBy += need[c] * mid - have[c];
            if (shortBy <= w) {
                ans = mid;
                lo = mid + 1;   // viz: fits
            } else {
                hi = mid - 1;   // viz: short
            }
        }
        System.out.println(ans);
    }
}

// Reads numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
