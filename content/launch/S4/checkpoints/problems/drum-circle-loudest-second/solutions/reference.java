import java.io.*;
import java.util.*;

public class Main {
    static int[] loudestSecond(int n, int T, int[] p) {
        int[] have = new int[T + 1];
        int[] loud = new int[T + 1];
        for (int q : p)
            if (q <= T) have[q]++;
        for (int q = 1; q <= T; q++) {
            if (have[q] == 0) continue;
            for (int s = q; s <= T; s += q) {
                loud[s] += have[q];  // viz: beat
            }
        }
        int best = 1;
        for (int s = 2; s <= T; s++)
            if (loud[s] > loud[best]) best = s;
        return new int[] {best, loud[best]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), T = in.nextInt();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        int[] answer = loudestSecond(n, T, p);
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
