import java.io.*;
import java.util.*;

public class Main {
    // Wrong: reads k with nextInt(). A counter like 10^18 does not fit in an int, so parsing it throws
    // NumberFormatException and the program crashes.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int k = in.nextInt();
            char d = in.next().charAt(0);
            String[] names = new String[n];
            for (int i = 0; i < n; i++) names[i] = in.next();
            int s = k % n;
            if (d == 'R') s = (n - s) % n;
            StringBuilder line = new StringBuilder();
            for (int i = 0; i < n; i++) {
                if (i > 0) line.append(' ');
                line.append(names[(s + i) % n]);
            }
            out.append(line).append('\n');
        }
        System.out.print(out);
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
