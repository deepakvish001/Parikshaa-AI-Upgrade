import java.io.*;
import java.util.*;

public class Main {
    // Bug: phase 2 restarts the slow walker at a[0] (1 step ahead) instead of at slot 0.
    // Then it stays 1 step out of line with the fast walker and, unless the loop has length 1,
    // the 2 never meet: the while loop runs forever.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n + 1];
        for (int i = 0; i <= n; i++) a[i] = in.nextInt();
        int slow = a[0];
        int fast = a[a[0]];
        while (slow != fast) {
            slow = a[slow];
            fast = a[a[fast]];
        }
        slow = a[0];
        while (slow != fast) {
            slow = a[slow];
            fast = a[fast];
        }
        System.out.println(slow);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
