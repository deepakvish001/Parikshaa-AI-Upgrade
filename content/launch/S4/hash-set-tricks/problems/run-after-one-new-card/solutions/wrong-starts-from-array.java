import java.io.*;
import java.util.*;

public class Main {
    // Correct but too slow: looks for chain starts in the input array, repeats included, instead
    // of in the set. A start that appears k times walks its whole chain k times: 10^5 copies of
    // the start of a chain of 10^5 numbers is 10^10 lookups.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        HashSet<Long> have = new HashSet<>();
        for (int i = 0; i < n; i++) {
            a[i] = in.nextLong();
            have.add(a[i]);
        }
        int best = 0;
        for (int i = 0; i < n; i++) {
            long x = a[i];
            if (have.contains(x - 1)) continue;
            long y = x;
            while (have.contains(y + 1)) y++;
            int len = (int) (y - x + 1);
            long w = y + 1;
            while (have.contains(w + 1)) w++;
            int right = (int) (w - (y + 1));
            best = Math.max(best, len + 1 + right);
        }
        System.out.println(best);
    }
}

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
