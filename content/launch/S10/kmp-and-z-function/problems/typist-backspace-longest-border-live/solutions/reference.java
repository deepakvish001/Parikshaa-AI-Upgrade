import java.io.*;
import java.util.*;

public class Main {
    // Return one reading for every key.
    static int[] meterReadings(String keys) {
        int q = keys.length();
        int[] pi = new int[q + 1], out = new int[q];
        int[][] rows = new int[q + 1][];
        int len = 0;
        for (int i = 0; i < q; i++) {
            char ch = keys.charAt(i);
            if (ch == '<') {
                if (len > 0) len--;
            } else {
                int c = ch - 'a';
                int[] row = len > 0 ? rows[pi[len]].clone() : new int[26];
                pi[len + 1] = row[c];
                row[c] = len + 1;
                rows[len] = row;
                len++;
            }
            out[i] = pi[len];  // viz: key
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String keys = in.next();
        StringBuilder sb = new StringBuilder();
        for (int x : meterReadings(keys)) sb.append(x).append(' ');
        System.out.println(sb.toString().trim());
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
