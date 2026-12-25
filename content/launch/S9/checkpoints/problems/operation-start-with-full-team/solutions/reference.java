import java.io.*;
import java.util.*;

public class Main {
    // role[i] is 'S' or 'A'; slot i covers minutes l[i] up to, not including, r[i].
    static int earliestStart(int n, int p, int q, int d, char[] role, int[] l, int[] r) {
        int[][] events = new int[2 * n][];
        for (int i = 0; i < n; i++) {
            int s = role[i] == 'S' ? 1 : 0, a = 1 - s;
            events[2 * i] = new int[] {l[i], s, a};
            events[2 * i + 1] = new int[] {r[i], -s, -a};
        }
        Arrays.sort(events, (x, y) -> Integer.compare(x[0], y[0]));
        int surgeons = 0, others = 0, since = -1;
        int i = 0;
        while (i < events.length) {
            int now = events[i][0];
            while (i < events.length && events[i][0] == now) {
                surgeons += events[i][1];
                others += events[i][2];
                i++;
            }
            boolean ok = surgeons >= p && others >= q;  // viz: look
            if (ok && since < 0) {
                since = now;
            } else if (!ok && since >= 0) {
                if (now - since >= d) return since;
                since = -1;
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), p = in.nextInt(), q = in.nextInt(), d = in.nextInt();
        char[] role = new char[n];
        int[] l = new int[n], r = new int[n];
        for (int i = 0; i < n; i++) {
            role[i] = in.next().charAt(0);
            l[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        System.out.println(earliestStart(n, p, q, d, role, l, r));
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
