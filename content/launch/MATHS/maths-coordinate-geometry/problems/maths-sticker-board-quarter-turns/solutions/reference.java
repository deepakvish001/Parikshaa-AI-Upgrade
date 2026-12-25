import java.io.*;
import java.util.*;

public class Main {
    static long key(long dx, long dy) {
        return (dx + 4000000L) * 10000000L + (dy + 4000000L);
    }

    // stickers[i] is {x, y}. Return how many to add.
    static int stickersNeeded(int cx, int cy, int[][] stickers) {
        HashSet<Long> filled = new HashSet<>();
        for (int[] s : stickers) filled.add(key(s[0] - cx, s[1] - cy));
        int added = 0;
        for (int[] s : stickers) {
            int dx = s[0] - cx, dy = s[1] - cy, fresh = 0;
            for (int turn = 0; turn < 3; turn++) {
                int old = dx;
                dx = -dy;
                dy = old;
                if (filled.add(key(dx, dy))) fresh++;
            }
            added += fresh;  // viz: turn
        }
        return added;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), cx = in.nextInt(), cy = in.nextInt();
        int[][] stickers = new int[n][2];
        for (int i = 0; i < n; i++) {
            stickers[i][0] = in.nextInt();
            stickers[i][1] = in.nextInt();
        }
        System.out.println(stickersNeeded(cx, cy, stickers));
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
