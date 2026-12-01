import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        String t = in.next(), p = in.next();
        int n = t.length();
        // need[x] = how many more copies of letter x the window still needs.
        // It goes below 0 when the window holds extra copies of x.
        int[] need = new int[128];
        for (int i = 0; i < p.length(); i++) need[p.charAt(i)]++;
        int missing = p.length();   // letters of p, repeats counted, that the window does not cover yet
        int bestLen = n + 1;        // n + 1 means "no window found yet"
        int bestL = 0;
        int l = 0;
        for (int r = 0; r < n; r++) {
            int x = t.charAt(r);
            if (need[x] > 0) missing--;
            need[x]--;
            // While t[l..r] covers p, it is a candidate. Shrink it from the left until it breaks.
            while (missing == 0) {
                if (r - l + 1 < bestLen) {
                    bestLen = r - l + 1;
                    bestL = l;   // viz: better
                }
                int y = t.charAt(l);
                need[y]++;
                if (need[y] > 0) {
                    missing++;   // viz: broken
                }
                l++;
            }
        }
        System.out.println(bestLen > n ? "NONE" : t.substring(bestL, bestL + bestLen));
    }
}

// Reads tokens fast. You only call in.next() here.
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
