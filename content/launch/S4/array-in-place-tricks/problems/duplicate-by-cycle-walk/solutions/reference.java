import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n + 1];   // a[0..n], every value in 1..n
        for (int i = 0; i <= n; i++) a[i] = in.nextInt();
        // Read slot i as an arrow i -> a[i]. No arrow points to slot 0, so the walk from slot 0
        // runs into a loop, and the loop starts at the number that 2 arrows point to: the duplicate.
        int slow = a[0];
        int fast = a[a[0]];
        while (slow != fast) {   // phase 1: slow takes 1 step, fast takes 2, until they meet in the loop
            slow = a[slow];
            fast = a[a[fast]];   // viz: chase
        }
        slow = 0;   // viz: meet
        while (slow != fast) {   // phase 2: both take 1 step; they meet at the start of the loop
            slow = a[slow];
            fast = a[fast];   // viz: walk
        }
        System.out.println(slow);   // viz: found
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
