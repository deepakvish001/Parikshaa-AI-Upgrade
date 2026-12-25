import java.io.*;
import java.util.*;

public class Main {
    static byte[] memo = new byte[1 << 20];  // 0 unknown, 1 win, 2 lose
    static boolean win(int m, int used, int need) {
        if (memo[used] != 0) return memo[used] == 1;
        boolean res = false;
        for (int x = 1; x <= m && !res; x++) {
            int bit = 1 << (x - 1);
            if ((used & bit) != 0) continue;
            if (x >= need || !win(m, used | bit, need - x)) res = true;
        }
        memo[used] = (byte) (res ? 1 : 2);  // viz: save
        return res;
    }
    // Return true if the first player can force a win.
    static boolean canWin(int m, int target) {
        if (m * (m + 1) / 2 < target) return false;
        return win(m, 0, target);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int target = in.nextInt();
        System.out.println(canWin(m, target) ? "YES" : "NO");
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
