import java.io.*;
import java.util.*;

public class Main {
    static boolean fits(char[] p, String s) {
        int n = s.length();
        boolean[] row = new boolean[n + 1];
        row[0] = true;
        for (char c : p) {
            if (c == '*') {
                for (int j = 1; j <= n; j++) row[j] |= row[j - 1];
            } else {
                for (int j = n; j > 0; j--) row[j] = row[j - 1] && (c == '?' || c == s.charAt(j - 1));
                row[0] = false;
            }
        }
        return row[n];
    }

    static int countFits(String p, String[] labels) {
        int total = 0;
        char[] rule = p.toCharArray();
        for (String label : labels) {
            total += fits(rule, label) ? 1 : 0;  // viz: label
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String p = in.next();
        String[] labels = new String[in.nextInt()];
        for (int i = 0; i < labels.length; i++) labels[i] = in.next();
        System.out.println(countFits(p, labels));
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
