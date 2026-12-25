import java.io.*;
import java.util.*;

public class Main {
    // Next halt of the walk from x, or -1 if the walk has to stop there.
    static int jumpFrom(int[] step, int x, boolean forward) {
        if (x < 0) return -1;
        int y = Math.floorMod(x + step[x], step.length);
        if (y == x || step[y] == 0 || (step[y] > 0) != forward) return -1;
        return y;
    }
    static boolean hasOneWayLoop(int[] step) {
        int n = step.length;
        for (int i = 0; i < n; i++) {
            if (step[i] == 0) continue;
            boolean forward = step[i] > 0;
            int slow = i, fast = i;
            while (true) {
                slow = jumpFrom(step, slow, forward); fast = jumpFrom(step, jumpFrom(step, fast, forward), forward);  // viz: move
                if (slow < 0 || fast < 0) break;
                if (slow == fast) return true;
            }
            int x = i;
            while (step[x] != 0 && (step[x] > 0) == forward) {
                int y = Math.floorMod(x + step[x], n);
                step[x] = 0; x = y;  // viz: wipe
            }
        }
        return false;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] step = new int[n];
            for (int i = 0; i < n; i++) step[i] = in.nextInt();
            out.append(hasOneWayLoop(step) ? "YES" : "NO").append('\n');
        }
        System.out.print(out);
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
