import java.io.*;
import java.util.*;

public class Main {
    // ahead[i] is the student in front of student i (ahead[0] is not used). Return the number, or -1.
    static int fromBack(int[] ahead, int x, int k) {
        int[] behind = new int[ahead.length];
        for (int i = 1; i < ahead.length; i++)
            if (ahead[i] != 0) behind[ahead[i]] = i;
        int at = x;
        while (behind[at] != 0) {
            at = behind[at];  // viz: back
        }
        for (int steps = k - 1; steps > 0 && at != 0; steps--) {
            at = ahead[at];  // viz: front
        }
        return at != 0 ? at : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int x = in.nextInt();
        int k = in.nextInt();
        int[] ahead = new int[n + 1];
        for (int i = 1; i <= n; i++) ahead[i] = in.nextInt();
        System.out.println(fromBack(ahead, x, k));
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
