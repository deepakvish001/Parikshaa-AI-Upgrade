import java.io.*;
import java.util.*;

public class Main {
    // Return the fewest presses from level s to level t, or -1.
    static int fewestPresses(int M, int s, int t, int a, int b, int[] broken) {
        int[] steps = new int[M + 1];
        Arrays.fill(steps, -1);
        boolean[] bad = new boolean[M + 1];
        for (int x : broken) bad[x] = true;
        steps[s] = 0;
        int[] order = new int[M + 1];
        order[0] = s;
        int tail = 1;
        for (int head = 0; head < tail; head++) {
            int v = order[head];
            if (v == t) break;
            int[] to = {Math.min(M, v + a), Math.max(0, v - b), v / 2};
            for (int w : to) {
                if (steps[w] == -1 && !bad[w]) {
                    steps[w] = steps[v] + 1;  // viz: reach
                    order[tail++] = w;
                }
            }
        }
        return steps[t];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int M = in.nextInt();
        int s = in.nextInt();
        int t = in.nextInt();
        int a = in.nextInt();
        int b = in.nextInt();
        int c = in.nextInt();
        int[] broken = new int[c];
        for (int i = 0; i < c; i++) broken[i] = in.nextInt();
        System.out.println(fewestPresses(M, s, t, a, b, broken));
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
