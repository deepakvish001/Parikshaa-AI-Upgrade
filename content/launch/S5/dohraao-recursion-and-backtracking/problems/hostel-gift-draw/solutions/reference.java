import java.io.*;
import java.util.*;

public class Main {
    static int n;
    static int[] room, p;
    static boolean[] used;
    static int count = 0;
    static StringBuilder list = new StringBuilder();

    static void giveFrom(int i) {
        // Friends 1..i-1 already have a receiver. Choose one for friend i.
        if (i > n) {
            // Base case: everyone gives one gift. Record this way.
            for (int k = 1; k <= n; k++) {
                if (k > 1) list.append(' ');
                list.append(p[k]);
            }
            list.append('\n');
            count++;  // viz: done
            return;
        }
        // Try receivers in increasing order, so the ways come out in dictionary order.
        for (int v = 1; v <= n; v++) {
            if (used[v] || v == i || v == room[i]) continue;  // taken, yourself, or your roommate
            p[i] = v;
            used[v] = true;  // viz: choose
            giveFrom(i + 1);
            used[v] = false;  // undo: v can receive from someone else in later ways
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        n = in.nextInt();
        room = new int[n + 1];
        for (int k = 1; k <= n; k++) room[k] = in.nextInt();
        p = new int[n + 1];
        used = new boolean[n + 1];
        giveFrom(1);
        System.out.print(count + "\n" + list);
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
