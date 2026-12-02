import java.io.*;
import java.util.*;

public class Main {
    // Bug: accepts x boards only when the shortfall is strictly less than w. When the boards need
    // exactly w blanks, the last board is wrongly refused.
    public static void main(String[] args) throws IOException {
        In in = new In();
        String name = in.next();
        long[] have = new long[26];
        for (int c = 0; c < 26; c++) have[c] = in.nextLong();
        long w = in.nextLong();
        long[] need = new long[26];
        for (int i = 0; i < name.length(); i++) need[name.charAt(i) - 'a']++;
        long total = w;
        for (long x : have) total += x;
        long lo = 0, hi = total / name.length(), ans = 0;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            long shortBy = 0;
            for (int c = 0; c < 26; c++)
                if (need[c] * mid > have[c]) shortBy += need[c] * mid - have[c];
            if (shortBy < w || shortBy == 0) {
                ans = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        System.out.println(ans);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
