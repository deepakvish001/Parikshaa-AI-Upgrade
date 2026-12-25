import java.io.*;
import java.util.*;

public class Main {
    // up[i] for i = 2..n; busy and has are strings, character 0 is office 1.
    static int newMachines(int n, int r, int[] up, String busy, String has) {
        final int FAR = 1000000000;
        int[] wait = new int[n + 1], near = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            wait[i] = busy.charAt(i - 1) == '1' ? 0 : -FAR;
            near[i] = has.charAt(i - 1) == '1' ? 0 : FAR;
        }
        int total = 0;
        for (int v = n; v >= 1; v--) {
            if ((long) wait[v] + near[v] <= r) wait[v] = -FAR;  // viz: office
            if (wait[v] == r || (v == 1 && wait[v] >= 0)) {
                total++;
                near[v] = 0;
                wait[v] = -FAR;
            }
            if (v > 1) {
                int p = up[v];
                wait[p] = Math.max(wait[p], wait[v] + 1);
                near[p] = Math.min(near[p], near[v] + 1);
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), r = in.nextInt();
        int[] up = new int[n + 1];
        for (int i = 2; i <= n; i++) up[i] = in.nextInt();
        String busy = in.next(), has = in.next();
        System.out.println(newMachines(n, r, up, busy, has));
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
