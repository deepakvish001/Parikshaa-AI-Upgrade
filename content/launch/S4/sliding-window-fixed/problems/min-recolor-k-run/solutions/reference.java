import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        String s = in.next();
        // Count the white planks in the first window, planks 0 .. k - 1 (0-based).
        int w = 0;
        for (int i = 0; i < k; i++)
            if (s.charAt(i) == 'W') w++;
        int best = w;  // viz: first
        // Slide: at index i, plank i comes in and plank i - k goes out. The window is now i - k + 1 .. i.
        for (int i = k; i < n; i++) {
            w += (s.charAt(i) == 'W' ? 1 : 0) - (s.charAt(i - k) == 'W' ? 1 : 0);  // viz: slide
            if (w < best) {
                best = w;  // viz: better
            }
        }
        System.out.println(best);
    }
}

// Reads numbers and words fast. You only call in.nextInt() / in.next().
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
