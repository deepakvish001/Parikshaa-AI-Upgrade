import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Prices become whole paise straight from the text: no double, so every sum is exact.
    static int paise(String s) {
        int whole = 0, frac = 0, i = 0;
        while (i < s.length() && s.charAt(i) != '.') whole = whole * 10 + (s.charAt(i++) - '0');
        if (i < s.length()) {
            i++;
            int digits = 0;
            while (i < s.length()) {
                frac = frac * 10 + (s.charAt(i++) - '0');
                digits++;
            }
            if (digits == 1) frac *= 10; // "149.5" means 50 paise, not 5
        }
        return whole * 100 + frac;
    }

    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        final int LIM = 1000000;
        int n = Integer.parseInt(next());
        int target = paise(next());
        int[] cnt = new int[LIM];
        long ans = 0; // up to 4999950000 pairs: long, not int
        for (int i = 0; i < n; i++) {
            int x = paise(next());                                             // viz: read
            int need = target - x;
            long found = (need > 0 && need < LIM) ? cnt[need] : 0;
            ans += found;                                                      // viz: look
            cnt[x]++;
        }
        System.out.println(ans);
    }
}
