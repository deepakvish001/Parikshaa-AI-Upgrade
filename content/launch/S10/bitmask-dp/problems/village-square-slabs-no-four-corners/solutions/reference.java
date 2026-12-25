import java.io.*;
import java.util.*;

public class Main {
    // Return the number of pavings modulo 1000000007.
    static long countPavings(int r, int c, String[] grid) {
        int mod = 1000000007;
        int[] power = new int[c + 1];
        power[0] = 1;
        for (int j = 1; j <= c; j++) power[j] = power[j - 1] * 3;
        int states = power[c] * 2;
        int[] ways = new int[states], nxt = new int[states];
        ways[0] = 1;
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) {
                boolean isFree = grid[i].charAt(j) == '.';
                boolean left = j > 0 && isFree && grid[i].charAt(j - 1) == '.';
                boolean block = i > 0 && left && grid[i - 1].charAt(j) == '.' && grid[i - 1].charAt(j - 1) == '.';
                boolean down = i + 1 < r && grid[i + 1].charAt(j) == '.';
                int unit = power[j];
                Arrays.fill(nxt, 0);
                for (int key = 0; key < states; key++) {
                    int value = ways[key];
                    if (value == 0) continue;
                    int code = key >> 1;
                    boolean up = j > 0 && (key & 1) == 1;
                    int old = code / unit % 3;
                    int base = code - old * unit;
                    if (!isFree) {
                        nxt[base * 2] = (nxt[base * 2] + value) % mod;
                    } else if (old == 1) {
                        nxt[base * 2 + 1] = (nxt[base * 2 + 1] + value) % mod;
                    } else {
                        if (!block || up || old == 2) {
                            nxt[base * 2] = (nxt[base * 2] + value) % mod;
                            if (down) nxt[(base + unit) * 2] = (nxt[(base + unit) * 2] + value) % mod;
                        }
                        if (left && !up && code / power[j - 1] % 3 == 0) {
                            int to = (base + 2 * unit) * 2;
                            nxt[to] = (nxt[to] + value) % mod;
                        }
                    }
                }
                int[] swap = ways;
                ways = nxt;  // viz: cell
                nxt = swap;
            }
        }
        long total = 0;
        for (int value : ways) total = (total + value) % mod;
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt();
        String[] grid = new String[r];
        for (int i = 0; i < r; i++) grid[i] = in.next();
        System.out.println(countPavings(r, c, grid));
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
