import java.io.*;
import java.util.*;

public class Main {
    // a[i] is the gap of camera i. Return {count, first}.
    static int[] flashSeconds(int n, int T, int k, int[] a) {
        int[] same = new int[T + 1], flashes = new int[T + 1];
        for (int x : a)
            if (x <= T) same[x]++;
        for (int d = 1; d <= T; d++) {
            if (same[d] == 0) continue;
            for (int t = d; t <= T; t += d) flashes[t] += same[d];  // viz: spread
        }
        int total = 0, first = 0;
        for (int t = 1; t <= T; t++) {
            if (flashes[t] == k) {
                total++;
                if (first == 0) first = t;
            }
        }
        return new int[] {total, first};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), T = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] answer = flashSeconds(n, T, k, a);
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
