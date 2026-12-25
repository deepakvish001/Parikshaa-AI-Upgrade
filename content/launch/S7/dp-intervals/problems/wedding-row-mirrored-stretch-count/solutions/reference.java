import java.io.*;
import java.util.*;

public class Main {
    static int countMirrored(String s) {
        int n = s.length();
        boolean[] pal = new boolean[n];
        int total = 0;
        for (int j = 0; j < n; j++) {
            for (int i = 0; i < j; i++) {
                pal[i] = s.charAt(i) == s.charAt(j) && (j - i < 3 || pal[i + 1]);  // viz: cell
                if (pal[i]) total++;
            }
            pal[j] = true;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(countMirrored(in.next()));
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
