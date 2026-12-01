import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] is the board after board i; 0 means the trail ends at an exit.
    // Returns {mu, lam}: boards before the loop, and boards on the loop (lam = 0 if there is no loop).
    static int[] tailAndLoop(int[] nxt, int s) {
        int slow = s;
        int fast = s;
        boolean met = false;
        // Floyd: slow moves 1 board, fast moves 2 boards.
        while (nxt[fast] != 0 && nxt[nxt[fast]] != 0) {
            slow = nxt[slow];
            fast = nxt[nxt[fast]];  // viz: move
            if (slow == fast) {
                met = true;
                break;
            }
        }
        if (!met) {
            // No loop: every board on the trail is part of the approach.
            int length = 0;
            int cur = s;
            while (cur != 0) {
                length++;
                cur = nxt[cur];
            }
            return new int[] {length, 0};  // viz: noloop
        }
        // Loop length: walk once round the loop from the meeting board.
        int lam = 1;
        int cur = nxt[slow];
        while (cur != slow) {
            cur = nxt[cur];
            lam++;  // viz: lap
        }
        // Tail length: start one pointer lam boards ahead; when the gap is a whole loop they meet at the entry.
        int ahead = s;
        for (int i = 0; i < lam; i++) ahead = nxt[ahead];
        int behind = s;
        int mu = 0;
        while (behind != ahead) {
            behind = nxt[behind];
            ahead = nxt[ahead];
            mu++;  // viz: gap
        }
        return new int[] {mu, lam};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), s = in.nextInt();
            int[] nxt = new int[n + 1];
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            int[] r = tailAndLoop(nxt, s);
            out.append(r[0]).append(' ').append(r[1]).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
