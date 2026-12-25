import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest OR of the k team codes.
    static int smallestBoard(int k, int[] a) {
        int answer = 0;
        for (int value : a) answer |= value;
        for (int bit = 29; bit >= 0; bit--) {
            if ((answer >> bit & 1) == 0) continue;
            int limit = answer & ~(1 << bit);  // viz: try
            int prefix = 0, places = 0;
            for (int value : a) {
                prefix ^= value;
                if ((prefix & ~limit) == 0) places++;
            }
            if (places >= k && (prefix & ~limit) == 0) answer = limit;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(smallestBoard(k, a));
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
