import java.io.*;
import java.util.*;

public class Main {
    // Return the number of fixes.
    static int waysToFix(String code) {
        int n = code.length();
        int rest = 0;
        for (int i = 0; i < n; i++) {
            int sign = (n - 1 - i) % 2 == 0 ? 1 : -1;
            rest = Math.floorMod(rest + sign * (code.charAt(i) - '0'), 11);
        }
        int count = 0;
        for (int i = 0; i < n; i++) {
            int sign = (n - 1 - i) % 2 == 0 ? 1 : -1;
            int d = code.charAt(i) - '0';
            int e = Math.floorMod(d - sign * rest, 11);
            if (e <= 9 && e != d && !(i == 0 && e == 0)) count++;  // viz: place
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(waysToFix(in.next()));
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
