import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        char[] s = in.next().toCharArray();
        long total = 0;              // at most n(n + 1) / 2 = 12502500, so int would fit; long costs nothing
        for (int c = 0; c < 2 * n - 1; c++) {
            int lo = c / 2;          // even c: the middle is the letter lo; odd c: the gap between lo and lo + 1
            int hi = lo + c % 2;
            int k = 0;               // each successful step is 1 more mirror piece with this middle
            while (lo - k >= 0 && hi + k < n && s[lo - k] == s[hi + k]) k++;
            total += k;   // viz: centre
        }
        System.out.println(total);
    }
}

// Reads tokens fast. You only call in.next() / in.nextInt().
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
