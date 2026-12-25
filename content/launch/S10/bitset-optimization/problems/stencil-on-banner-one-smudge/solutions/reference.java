import java.io.*;
import java.util.*;

public class Main {
    static int[] stencilPlaces(String s, String[] holes) {
        int n = s.length(), m = holes.length;
        long[][] where = new long[26][n / 64 + 2 + m / 64];
        for (int i = 0; i < n; i++) where[s.charAt(i) - 'a'][i / 64] |= 1L << (i % 64);
        int places = n - m + 1, words = (places + 63) / 64;
        long[] exact = new long[words];
        Arrays.fill(exact, -1L);
        exact[words - 1] = -1L >>> (64 * words - places);
        long[] near = exact.clone();
        for (int j = 0; j < m; j++) {
            int q = j / 64, r = j % 64;
            char[] letters = holes[j].toCharArray();
            for (int w = 0; w < words; w++) {
                long low = 0, high = 0;
                for (char c : letters) {
                    low |= where[c - 'a'][w + q];
                    high |= where[c - 'a'][w + q + 1];
                }
                long fits = r == 0 ? low : (low >>> r) | (high << (64 - r));
                near[w] = (near[w] & fits) | exact[w];  // viz: hole
                exact[w] &= fits;
            }
        }
        int good = 0, first = 0;
        for (int w = 0; w < words; w++) {
            if (near[w] != 0 && first == 0) first = w * 64 + Long.numberOfTrailingZeros(near[w]) + 1;
            good += Long.bitCount(near[w]);
        }
        return new int[] {good, first};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        int m = in.nextInt();
        String[] holes = new String[m];
        for (int j = 0; j < m; j++) holes[j] = in.next();
        int[] answer = stencilPlaces(s, holes);
        System.out.println(answer[0] + " " + answer[1]);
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
