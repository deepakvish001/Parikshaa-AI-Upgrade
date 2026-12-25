import java.io.*;
import java.util.*;

public class Main {
    static final long LOW = -1000000000000000000L;
    static long[] up, down, best;

    static void pull(int v) {
        int a = 2 * v, b = a + 1;
        up[v] = Math.max(up[a], up[b]);
        down[v] = Math.max(down[a], down[b]);
        best[v] = Math.max(Math.max(best[a], best[b]), up[a] + down[b]);
    }

    // events[i] = {type, a, b, d}. Return the answers of type 2.
    static List<Long> bestDeals(int c, int[] send, int[] receive, int[][] events) {
        int n = send.length, size = 1;
        while (size < n) size *= 2;
        up = new long[2 * size];
        down = new long[2 * size];
        best = new long[2 * size];
        Arrays.fill(up, LOW);
        Arrays.fill(down, LOW);
        Arrays.fill(best, LOW);
        for (int i = 0; i < n; i++) {
            up[size + i] = send[i] + (long) c * i;
            down[size + i] = receive[i] - (long) c * i;
        }
        for (int v = size - 1; v > 0; v--) pull(v);
        List<Long> answers = new ArrayList<>();
        int[] left = new int[64], right = new int[64];
        for (int[] e : events) {
            if (e[0] == 1) {
                int i = e[1] - 1, v = size + i;
                up[v] = e[2] + (long) c * i;
                down[v] = e[3] - (long) c * i;
                for (v /= 2; v > 0; v /= 2) pull(v);  // viz: pull
                continue;
            }
            int a = 0, b = 0;
            for (int lo = size + e[1] - 1, hi = size + e[2]; lo < hi; lo /= 2, hi /= 2) {
                if ((lo & 1) == 1) left[a++] = lo++;
                if ((hi & 1) == 1) right[b++] = --hi;
            }
            while (b > 0) left[a++] = right[--b];
            long sender = LOW, deal = LOW;
            for (int k = 0; k < a; k++) {
                int v = left[k];
                deal = Math.max(Math.max(deal, best[v]), sender + down[v]);  // viz: join
                sender = Math.max(sender, up[v]);
            }
            answers.add(deal);
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt(), c = in.nextInt();
        int[] send = new int[n], receive = new int[n];
        for (int i = 0; i < n; i++) send[i] = in.nextInt();
        for (int i = 0; i < n; i++) receive[i] = in.nextInt();
        int[][] events = new int[q][4];
        for (int[] e : events)
            for (int k = 0; k < 4; k++) e[k] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (long a : bestDeals(c, send, receive, events)) sb.append(a).append('\n');
        System.out.print(sb);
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
