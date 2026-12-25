import java.io.*;
import java.util.*;

public class Main {
    // up[i] is the office above office i, or 0; up is indexed 1..n. Return the first shared office, or 0.
    static int meetingOffice(int[] up, int a, int b) {
        int x = a, y = b;
        while (x != y) {
            x = x != 0 ? up[x] : b; y = y != 0 ? up[y] : a;  // viz: step
        }
        return x;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] up = new int[n + 1];
        for (int i = 1; i <= n; i++) up[i] = in.nextInt();
        while (q-- > 0) {
            int a = in.nextInt();
            int b = in.nextInt();
            System.out.println(meetingOffice(up, a, b));
        }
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
