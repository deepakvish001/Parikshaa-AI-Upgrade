import java.io.*;
import java.util.*;

public class Main {
    // Copies the 0-indexed version (start at index 0) but starts at slip 1. Slip 1 can lie on a loop
    // itself, and then the "loop entry" is slip 1, whatever the repeated number is.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] a = new int[n + 2];
            for (int i = 1; i <= n + 1; i++) a[i] = in.nextInt();
            int slow = 1, fast = 1;
            do {
                slow = a[slow];
                fast = a[a[fast]];
            } while (slow != fast);
            slow = 1;
            while (slow != fast) {
                slow = a[slow];
                fast = a[fast];
            }
            out.append(slow).append('\n');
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
