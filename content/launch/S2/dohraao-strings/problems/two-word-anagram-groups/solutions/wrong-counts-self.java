import java.io.*;
import java.util.*;

// Wrong: starts the inner loop at j = i, so every word is paired with itself and
// the answer is n too big.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] sigs = new int[n][26];
        for (int i = 0; i < n; i++) {
            String w = in.next();
            for (int k = 0; k < w.length(); k++) sigs[i][w.charAt(k) - 'a']++;
        }
        long pairs = 0;
        for (int i = 0; i < n; i++)
            for (int j = i; j < n; j++)
                if (Arrays.equals(sigs[i], sigs[j])) pairs++;
        System.out.println(pairs);
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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
