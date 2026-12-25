import java.io.*;
import java.util.*;

public class Main {
    static String fixTag(String s, String t) {
        int n = s.length(), m = t.length(), i = 0;
        while (i < n && i < m && s.charAt(i) == t.charAt(i)) {
            i++;  // viz: agree
        }
        if (s.equals(t)) return "SAME";
        if (n == m && s.substring(i + 1).equals(t.substring(i + 1))) return "CHANGE";
        if (n + 1 == m && s.substring(i).equals(t.substring(i + 1))) return "ADD";
        if (n == m + 1 && s.substring(i + 1).equals(t.substring(i))) return "REMOVE";
        return "NO";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        String t = in.next();
        System.out.println(fixTag(s, t));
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
