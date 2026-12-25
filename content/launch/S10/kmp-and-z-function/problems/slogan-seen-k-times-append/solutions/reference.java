import java.io.*;
import java.util.*;

public class Main {
    // Return the fewest letters to append to t so that p appears at least k times.
    static long lettersToAdd(char[] t, char[] p, int k) {
        int m = p.length;
        int[] pi = new int[m];
        for (int i = 1; i < m; i++) {
            int j = pi[i - 1];
            while (j > 0 && p[i] != p[j]) j = pi[j - 1];
            pi[i] = j + (p[i] == p[j] ? 1 : 0);
        }
        int matched = 0, seen = 0;
        for (char letter : t) {
            while (matched > 0 && letter != p[matched]) matched = pi[matched - 1];
            if (letter == p[matched]) matched++;
            if (matched == m) {  // viz: read
                seen++;
                matched = pi[m - 1];
            }
        }
        if (seen >= k) return 0;
        return (m - matched) + (long) (k - seen - 1) * (m - pi[m - 1]);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        char[] t = in.next().toCharArray();
        char[] p = in.next().toCharArray();
        System.out.println(lettersToAdd(t, p, k));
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
