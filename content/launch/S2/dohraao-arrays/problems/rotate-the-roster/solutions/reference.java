import java.io.*;
import java.util.*;

public class Main {
    // Return the roster after k turns in direction d ('L' or 'R').
    static String[] rotateRoster(String[] names, long k, char d) {
        int n = names.length;
        String[] rotated = new String[n];
        int s = (int) (k % n);  // viz: shrink
        if (d == 'R') {
            s = (n - s) % n;  // viz: turn
        }
        for (int i = 0; i < n; i++) {
            rotated[i] = names[(s + i) % n];  // viz: place
        }
        return rotated;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long k = in.nextLong();
            char d = in.next().charAt(0);
            String[] names = new String[n];
            for (int i = 0; i < n; i++) names[i] = in.next();
            out.append(String.join(" ", rotateRoster(names, k, d))).append('\n');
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
