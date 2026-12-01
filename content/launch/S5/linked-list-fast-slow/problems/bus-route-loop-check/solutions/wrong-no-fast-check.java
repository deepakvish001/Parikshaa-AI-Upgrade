import java.io.*;
import java.util.*;

public class Main {
    static class Stop {
        Stop next;
    }

    static boolean hasLoop(Stop head) {
        Stop slow = head, fast = head;
        // BUG: only fast is checked. When fast stands on the last stop before the depot,
        // fast.next is null and fast.next.next throws NullPointerException.
        while (fast != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) return true;
        }
        return false;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), h = in.nextInt();
            Stop[] stop = new Stop[n + 1];
            for (int i = 1; i <= n; i++) stop[i] = new Stop();
            for (int i = 1; i <= n; i++) {
                int j = in.nextInt();
                stop[i].next = j == 0 ? null : stop[j];
            }
            out.append(hasLoop(stop[h]) ? "YES\n" : "NO\n");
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
