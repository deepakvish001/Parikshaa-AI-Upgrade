import java.io.*;
import java.util.*;

public class Main {
    // Shift i is [s[i], e[i]). Return {nurse number from 1, alone minutes}.
    static long[] loneliest(int n, int[] s, int[] e) {
        long[] events = new long[2 * n];
        for (int i = 0; i < n; i++) {
            events[2 * i] = ((long) s[i] << 20) | (i + 1);
            events[2 * i + 1] = ((long) e[i] << 20) | (1 << 19) | (i + 1);
        }
        Arrays.sort(events);
        long[] alone = new long[n + 1];
        int on = 0, who = 0;
        long before = 0;
        for (long ev : events) {
            long time = ev >> 20;
            if (on == 1) alone[who] += time - before;  // viz: gap
            on += (ev & (1 << 19)) == 0 ? 1 : -1;
            who ^= (int) (ev & ((1 << 19) - 1));
            before = time;
        }
        int best = 1;
        for (int i = 2; i <= n; i++)
            if (alone[i] > alone[best]) best = i;
        return new long[] {best, alone[best]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] s = new int[n], e = new int[n];
        for (int i = 0; i < n; i++) {
            s[i] = in.nextInt();
            e[i] = in.nextInt();
        }
        long[] res = loneliest(n, s, e);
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
