import java.io.*;
import java.util.*;

public class Main {
    // s.charAt(i) is 'H' or 'E': the language of the caller at place i.
    static int fewestSwitches(String s) {
        int n = s.length();
        int blocks = 1;
        boolean lone = false, inner = false;
        for (int i = 0; i < n; i++) {
            boolean first = i == 0 || s.charAt(i - 1) != s.charAt(i);  // viz: seat
            boolean last = i == n - 1 || s.charAt(i + 1) != s.charAt(i);
            if (i > 0 && first) blocks++;
            if (first && last) {
                lone = true;
                if (i > 0 && i < n - 1) inner = true;
            }
        }
        if (inner && blocks >= 4) return blocks - 3;
        if (lone && blocks >= 3) return blocks - 2;
        return blocks - 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        System.out.println(fewestSwitches(s));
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
