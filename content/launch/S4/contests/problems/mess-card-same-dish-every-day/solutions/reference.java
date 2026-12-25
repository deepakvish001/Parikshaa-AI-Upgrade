import java.io.*;
import java.util.*;

public class Main {
    static int[] longestLoyalty(int[] a) {
        int best = 0, dish = 0;
        for (int j = 0; j < 20; j++) {
            int run = 0;
            for (int x : a) {
                if ((x >> j & 1) == 1) {
                    run++;  // viz: day
                    if (run > best) { best = run; dish = j + 1; }
                } else {
                    run = 0;
                }
            }
        }
        return new int[] {best, dish};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] answer = longestLoyalty(a);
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
