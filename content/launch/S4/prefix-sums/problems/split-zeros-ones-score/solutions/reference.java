import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String s = in.next();
        // Cut after p mangoes: zerosLeft = raw mangoes in s[1..p], onesRight = ripe ones in s[p+1..n].
        int onesRight = 0;
        for (int i = 0; i < n; i++) if (s.charAt(i) == '1') onesRight++;
        int zerosLeft = 0, best = -1, bestCut = 0;
        for (int p = 1; p < n; p++) {
            if (s.charAt(p - 1) == '0') zerosLeft++;
            else onesRight--;
            int score = zerosLeft + onesRight;   // viz: cut
            if (score > best) { best = score; bestCut = p; }   // viz: better
        }
        System.out.println(best + " " + bestCut);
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
