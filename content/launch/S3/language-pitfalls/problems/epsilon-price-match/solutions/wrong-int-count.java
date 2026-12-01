import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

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
            if (digits == 1) frac *= 10;
        }
        return whole * 100 + frac;
    }

    // Bug: the prices are exact paise, but the pair count is an int. 100000 equal prices make
    // 4999950000 pairs, past 2147483647, and the count wraps.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        final int LIM = 1000000;
        int n = Integer.parseInt(next());
        int target = paise(next());
        int[] cnt = new int[LIM];
        int ans = 0;
        for (int i = 0; i < n; i++) {
            int x = paise(next());
            int need = target - x;
            if (need > 0 && need < LIM) ans += cnt[need];
            cnt[x]++;
        }
        System.out.println(ans);
    }
}
