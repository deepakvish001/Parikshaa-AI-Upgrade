import java.io.*;
import java.util.*;

public class Main {
    // Return the weights for holes 1..n with total pull t, or {-1}.
    static int[] placeStones(int n, long t) {
        long least = (long) n * (n + 1) * (n + 2) / 6;
        long most = (long) n * (n + 1) * (2 * n + 1) / 6;
        if (t < least || t > most) return new int[] {-1};
        int[] res = new int[n];
        int low = 1, s = n;
        while (s > 4) {
            long rest = t - (long) s * s;
            if (rest >= (long) (s - 1) * s * (s + 1) / 6) {
                res[s - 1] = low + s - 1;  // viz: heavy
                t = rest;
            } else {
                res[s - 1] = low;  // viz: light
                low++;
                t -= (long) s * (s + 1) / 2;
            }
            s--;
        }
        int codes = 1;
        for (int i = 0; i < s; i++) codes *= s;
        for (int code = 0; code < codes; code++) {
            int value = code, seen = 0;
            long total = 0;
            int[] pick = new int[s];
            boolean good = true;
            for (int i = 0; i < s; i++) {
                int d = value % s;
                value /= s;
                if ((seen >> d & 1) == 1) good = false;
                seen |= 1 << d;
                pick[i] = d + 1;
                total += (long) (i + 1) * (d + 1);
            }
            if (good && total == t) {
                for (int i = 0; i < s; i++) res[i] = low + pick[i] - 1;
                return res;
            }
        }
        return new int[] {-1};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long t = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (int w : placeStones(n, t)) out.append(w).append(' ');
        System.out.println(out.toString().trim());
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
