import java.io.*;
import java.util.*;

public class Main {
    // t[0..n-1] are the readings. Return {number of episodes, longest episode}.
    static int[] watchAlarm(int n, int high, int low, int[] t) {
        boolean on = false;
        int run = 0, episodes = 0, longest = 0;
        for (int x : t) {
            if (!on && x >= high) {
                on = true;
                episodes++;
            } else if (on && x <= low) {
                on = false;
            }
            run = on ? run + 1 : 0;  // viz: read
            longest = Math.max(longest, run);
        }
        return new int[] {episodes, longest};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), high = in.nextInt(), low = in.nextInt();
        int[] t = new int[n];
        for (int i = 0; i < n; i++) t[i] = in.nextInt();
        int[] res = watchAlarm(n, high, low, t);
        System.out.println(res[0] + " " + res[1]);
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
