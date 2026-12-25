import java.io.*;
import java.util.*;

public class Main {
    static boolean canShift(String before, String after) {
        int n = before.length(), i = 0, j = 0;
        while (true) {
            while (i < n && before.charAt(i) == '_') i++;
            while (j < n && after.charAt(j) == '_') j++;
            if (i == n || j == n) return i == n && j == n;
            char kind = before.charAt(i);
            if (kind != after.charAt(j) || (kind == 'L' && i < j) || (kind == 'R' && i > j)) return false;
            i++; j++;  // viz: match
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String before = in.next();
            String after = in.next();
            out.append(canShift(before, after) ? "YES" : "NO").append('\n');
        }
        System.out.print(out);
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
