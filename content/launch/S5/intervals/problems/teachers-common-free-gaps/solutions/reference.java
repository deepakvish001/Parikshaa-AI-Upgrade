import java.io.*;
import java.util.*;

public class Main {
    // busy: every busy period {l, r} of every teacher, in one array. A minute is free for the meeting
    // only if no teacher is busy then.
    static List<int[]> freeWindows(int dayStart, int dayEnd, int[][] busy) {
        Arrays.sort(busy, (x, y) -> x[0] != y[0] ? Integer.compare(x[0], y[0]) : Integer.compare(x[1], y[1]));
        List<int[]> res = new ArrayList<>();
        int cur = dayStart;  // every minute in [dayStart, cur) is already known to be busy
        for (int[] b : busy) {
            int l = b[0], r = b[1];
            if (l > cur && cur < dayEnd) {
                // Nobody is busy during [cur, l): a free window (cut at the end of the day).
                res.add(new int[] {cur, Math.min(l, dayEnd)});  // viz: gap
            }
            cur = Math.max(cur, r);  // viz: busy
        }
        if (cur < dayEnd) res.add(new int[] {cur, dayEnd});
        return res;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int k = in.nextInt(), dayStart = in.nextInt(), dayEnd = in.nextInt();
            List<int[]> list = new ArrayList<>();
            for (int i = 0; i < k; i++) {
                int c = in.nextInt();
                for (int j = 0; j < c; j++) list.add(new int[] {in.nextInt(), in.nextInt()});
            }
            List<int[]> res = freeWindows(dayStart, dayEnd, list.toArray(new int[0][]));
            out.append(res.size()).append('\n');
            for (int[] w : res) out.append(w[0]).append(' ').append(w[1]).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
