import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            int k = in.nextInt();
            // All odd: give 1 student to each of the first k - 1 coaches; the last coach gets the rest.
            long leftOdd = n - (k - 1);  // viz: odd
            if (leftOdd >= 1 && leftOdd % 2 == 1) {
                out.append("YES\n");
                for (int i = 0; i < k - 1; i++) out.append("1 ");
                out.append(leftOdd).append('\n');
                continue;
            }
            // All even: give 2 students to each of the first k - 1 coaches; the last coach gets the rest.
            long leftEven = n - 2L * (k - 1);  // viz: even
            if (leftEven >= 2 && leftEven % 2 == 0) {
                out.append("YES\n");
                for (int i = 0; i < k - 1; i++) out.append("2 ");
                out.append(leftEven).append('\n');
            } else {
                out.append("NO\n");  // viz: no
            }
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
