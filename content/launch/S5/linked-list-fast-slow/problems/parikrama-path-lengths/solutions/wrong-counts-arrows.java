import java.io.*;
import java.util.*;

public class Main {
    // On a trail with no loop it counts the arrows (moves) instead of the boards, so it prints one too few.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), s = in.nextInt();
            int[] nxt = new int[n + 1];
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            int slow = s, fast = s;
            boolean met = false;
            while (nxt[fast] != 0 && nxt[nxt[fast]] != 0) {
                slow = nxt[slow];
                fast = nxt[nxt[fast]];
                if (slow == fast) { met = true; break; }
            }
            if (!met) {
                int length = 0, cur = s;
                while (nxt[cur] != 0) { cur = nxt[cur]; length++; }
                out.append(length).append(" 0\n");
                continue;
            }
            int lam = 1, cur = nxt[slow];
            while (cur != slow) { cur = nxt[cur]; lam++; }
            slow = s;
            int mu = 0;
            while (slow != fast) { slow = nxt[slow]; fast = nxt[fast]; mu++; }
            out.append(mu).append(' ').append(lam).append('\n');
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
