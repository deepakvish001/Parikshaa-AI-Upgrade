import java.io.*;
import java.util.*;

public class Main {
    // Thinks the meeting point of slow and fast is the loop entry, so it skips phase 2.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), s = in.nextInt();
            int[] nxt = new int[n + 1];
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            int slow = s, fast = s;
            boolean loop = false;
            while (nxt[fast] != 0 && nxt[nxt[fast]] != 0) {
                slow = nxt[slow];
                fast = nxt[nxt[fast]];
                if (slow == fast) { loop = true; break; }
            }
            if (!loop) { out.append("-1\n"); continue; }
            int entry = slow;
            int cur = entry;
            while (nxt[cur] != entry) cur = nxt[cur];
            out.append(entry).append(' ').append(cur).append('\n');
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
