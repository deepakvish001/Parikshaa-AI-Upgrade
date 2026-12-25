import java.io.*;
import java.util.*;

public class Main {
    static long start, step, n;

    static int at(long s) {
        return (int) (((start + step * s) % n + n) % n);
    }

    // commands[i] = {kind, x, y}. Add every look to seen; return the final belt.
    static int[] runBelt(int[] belt, int[][] commands, StringBuilder seen) {
        n = belt.length;
        start = 0;
        step = 1;
        for (int[] c : commands) {
            if (c[0] == 1) {
                start = at(-(long) c[1]);  // viz: turn
            } else if (c[0] == 2) {
                start = at(n - 1);  // viz: mirror
                step = -step;
            } else if (c[0] == 3) {
                int i = at(c[1] - 1), j = at(c[2] - 1);
                int t = belt[i]; belt[i] = belt[j]; belt[j] = t;  // viz: swap
            } else {
                seen.append(belt[at(c[1] - 1)]).append('\n');  // viz: look
            }
        }
        int[] result = new int[belt.length];
        for (int s = 0; s < belt.length; s++) result[s] = belt[at(s)];
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] belt = new int[n];
        for (int i = 0; i < n; i++) belt[i] = in.nextInt();
        int[][] commands = new int[q][3];
        for (int[] c : commands) {
            c[0] = in.nextInt();
            if (c[0] != 2) c[1] = in.nextInt();
            if (c[0] == 3) c[2] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        int[] result = runBelt(belt, commands, out);
        for (int i = 0; i < n; i++) out.append(result[i]).append(i + 1 < n ? ' ' : '\n');
        System.out.print(out);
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
