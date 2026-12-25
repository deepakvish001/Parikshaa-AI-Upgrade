import java.io.*;
import java.util.*;

public class Main {
    // draws[0] is d_n, draws[1] is d_(n-1), ... Return the contestants of seats 1..n.
    static int[] seatingAfter(int n, int[] draws, long rounds) {
        int[] ans = new int[n + 1];
        int[] come = new int[n + 1];
        for (int s = 0; s <= n; s++) come[s] = s;
        for (int i = n; i >= 2; i--) {
            int j = draws[n - i];
            int held = come[i]; come[i] = come[j]; come[j] = held;  // viz: swap
        }
        int[] cycle = new int[n];
        for (int start = 1; start <= n; start++) {
            if (ans[start] != 0) continue;
            int length = 1;
            cycle[0] = start;
            while (come[cycle[length - 1]] != start) {
                cycle[length] = come[cycle[length - 1]];
                length++;
            }
            int shift = (int) (rounds % length);
            for (int k = 0; k < length; k++) {
                ans[cycle[k]] = cycle[(k + shift) % length];  // viz: place
            }
        }
        return Arrays.copyOfRange(ans, 1, n + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long rounds = in.nextLong();
        int[] draws = new int[n - 1];
        for (int i = 0; i < n - 1; i++) draws[i] = in.nextInt();
        int[] ans = seatingAfter(n, draws, rounds);
        StringBuilder out = new StringBuilder();
        for (int x : ans) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
