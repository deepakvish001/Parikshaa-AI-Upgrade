import java.io.*;
import java.util.*;

public class Main {
    // a[1..n+1] holds roll numbers in 1..n. Read slip i as an arrow i -> a[i].
    // No slip holds n + 1, so slip n + 1 is never pointed to: start there.
    static int findRepeat(int[] a, int n) {
        int slow = n + 1;
        int fast = n + 1;
        // Phase 1: slow follows 1 arrow, fast follows 2, until they stand on the same slip.
        while (true) {
            slow = a[slow];
            fast = a[a[fast]];  // viz: move
            if (slow == fast) break;
        }
        // Phase 2: slow goes back to slip n + 1; both follow 1 arrow. They meet where the loop begins.
        slow = n + 1;
        while (slow != fast) {
            slow = a[slow];
            fast = a[fast];  // viz: walk
        }
        // The loop begins at a slip number that two different slips point to: the repeated roll number.
        return slow;  // viz: found
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] a = new int[n + 2];
            for (int i = 1; i <= n + 1; i++) a[i] = in.nextInt();
            out.append(findRepeat(a, n)).append('\n');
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
