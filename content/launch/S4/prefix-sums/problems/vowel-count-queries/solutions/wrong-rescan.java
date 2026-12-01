import java.io.*;
import java.util.*;

public class Main {
    // Correct but too slow: every question walks its whole range again. With 5 * 10^4 questions
    // that each cover almost all 10^5 letters, that is about 5 * 10^9 letter checks.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        String s = in.next();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int l = in.nextInt(), r = in.nextInt();
            int count = 0;
            for (int j = l; j <= r; j++) {
                if ("aeiou".indexOf(s.charAt(j - 1)) >= 0) count++;
            }
            out.append(count).append('\n');
        }
        System.out.print(out);
    }
}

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
