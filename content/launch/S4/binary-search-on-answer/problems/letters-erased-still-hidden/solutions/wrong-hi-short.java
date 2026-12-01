import java.io.*;
import java.util.*;

public class Main {
    static String s, p;
    static int[] when;   // when[i]: the wipe that erases position i (0-based), 1..r; r + 1 if never wiped

    // After the first k wipes, can p still be read from the letters that are left?
    static boolean hidden(int k) {
        int j = 0;
        for (int i = 0; i < s.length(); i++) {
            if (when[i] > k && s.charAt(i) == p.charAt(j)) {
                j++;
                if (j == p.length()) return true;
            }
        }
        return false;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        s = in.next();
        p = in.next();
        int r = in.nextInt();
        when = new int[s.length()];
        Arrays.fill(when, r + 1);
        for (int t = 1; t <= r; t++) when[in.nextInt() - 1] = t;
        int lo = 0, hi = r - 1, ans = -1;   // "the duster cannot wipe all r and still leave p"
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            boolean ok = hidden(mid);
            if (ok) {
                ans = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        System.out.println(ans);
    }
}

// Reads tokens fast. You only call in.next() / in.nextInt().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
