import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] is the stop after stop i (0 = the depot, where the route ends); stops are 1..n.
    // Floyd: slow moves one stop per round, fast moves two. If the route ends, fast reaches
    // the depot first. If it loops, fast laps slow inside the loop and they meet.
    static boolean hasLoop(int[] nxt, int head) {
        int slow = head;
        int fast = head;  // viz: start
        while (fast != 0 && nxt[fast] != 0) {
            slow = nxt[slow];
            fast = nxt[nxt[fast]];  // viz: move
            if (slow == fast) {
                return true;  // viz: meet
            }
        }
        return false;  // viz: exit
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), head = in.nextInt();
            int[] nxt = new int[n + 1];
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            out.append(hasLoop(nxt, head) ? "YES\n" : "NO\n");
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
