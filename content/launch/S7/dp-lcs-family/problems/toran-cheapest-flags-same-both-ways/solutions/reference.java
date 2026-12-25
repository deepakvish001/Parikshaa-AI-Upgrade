import java.io.*;
import java.util.*;

public class Main {
    static int cheapestMirror(int[] price, String text) {
        char[] s = text.toCharArray();
        int n = s.length;
        int[] row = new int[n];
        for (int i = n - 2; i >= 0; i--) {
            int inner = 0;
            for (int j = i + 1; j < n; j++) {
                int keep = row[j];
                if (s[i] == s[j]) row[j] = inner;
                else row[j] = Math.min(keep + price[s[i] - 'a'], row[j - 1] + price[s[j] - 'a']);
                inner = keep;  // viz: cell
            }
        }
        return row[n - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int[] price = new int[26];
        for (int i = 0; i < 26; i++) price[i] = in.nextInt();
        String s = in.next();
        System.out.println(cheapestMirror(price, s));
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
