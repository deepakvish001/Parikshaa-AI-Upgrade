import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        char[] s = in.next().toCharArray();
        int bestLen = 0, bestStart = 0;
        for (int c = 0; c < 2 * n - 1; c++) {
            int lo = c / 2;          // even c: the centre is the letter lo; odd c: the gap between lo and lo + 1
            int hi = lo + c % 2;
            int k = 0;               // grow outward while the 2 ends match
            while (lo - k >= 0 && hi + k < n && s[lo - k] == s[hi + k]) k++;
            int length = (lo == hi) ? 2 * k - 1 : 2 * k;
            int start = lo - k + 1;
            if (length > bestLen) { bestLen = length; bestStart = start; }   // viz: centre
        }
        System.out.print(bestLen + "\n" + new String(s, bestStart, bestLen) + "\n");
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
