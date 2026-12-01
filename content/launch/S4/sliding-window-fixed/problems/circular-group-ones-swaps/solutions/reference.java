import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String s = in.next();
        int[] a = new int[n];   // a[i] = 1 when chair i + 1 has a cousin
        int g = 0;              // the cousins; the block they end up in has exactly g chairs
        for (int i = 0; i < n; i++) {
            a[i] = s.charAt(i) - '0';
            g += a[i];
        }
        // inside = cousins already sitting in the window of g chairs that starts at chair start + 1
        int inside = 0;
        for (int i = 0; i < g; i++) inside += a[i];
        int best = inside;   // viz: first
        for (int start = 1; start < n; start++) {
            // the window turns 1 chair clockwise: chair start leaves, chair start + g joins (it may wrap past chair n)
            inside += a[(start + g - 1) % n] - a[start - 1];
            best = Math.max(best, inside);   // viz: slide
        }
        // every empty chair inside the best window needs 1 cousin from outside: 1 swap each
        System.out.println(g - best);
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
