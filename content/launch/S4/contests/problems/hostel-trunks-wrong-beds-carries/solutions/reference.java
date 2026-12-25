import java.io.*;
import java.util.*;

public class Main {
    // t[i] is the owner of the trunk under bed i (1..n), 0 if none. t[0] is not used.
    static int fewestCarries(int n, int[] t) {
        boolean[] seen = new boolean[n + 1];
        int carries = 0;
        for (int bed = 1; bed <= n; bed++) {
            if (t[bed] != 0 && t[bed] != bed) carries++;
        }
        for (int bed = 1; bed <= n; bed++) {
            int at = bed;
            while (at != 0 && !seen[at] && t[at] != at) {
                seen[at] = true;  // viz: step
                at = t[at];
                if (at == bed) carries++;
            }
        }
        return carries;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] t = new int[n + 1];
        for (int i = 1; i <= n; i++) t[i] = in.nextInt();
        System.out.println(fewestCarries(n, t));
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
