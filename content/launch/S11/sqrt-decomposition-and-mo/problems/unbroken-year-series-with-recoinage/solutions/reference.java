import java.io.*;
import java.util.*;

public class Main {
    static int[] have = new int[100002];
    static int[] year;
    static int series, lo, hi = -1;

    static void add(int y) {
        if (have[y]++ == 0) series += 1 - (have[y - 1] > 0 ? 1 : 0) - (have[y + 1] > 0 ? 1 : 0);
    }

    static void drop(int y) {
        if (--have[y] == 0) series -= 1 - (have[y - 1] > 0 ? 1 : 0) - (have[y + 1] > 0 ? 1 : 0);
    }

    static void put(int pos, int y) {
        if (pos >= lo && pos <= hi) {
            drop(year[pos]);
            add(y);
        }
        year[pos] = y;
    }

    // events[i] is {1, i, x} or {2, l, r}. Return the answers of type 2.
    static int[] seriesCounts(int[] start, int[][] events) {
        year = start.clone();
        int[] now = start.clone();
        List<int[]> asks = new ArrayList<>(), swaps = new ArrayList<>();
        for (int[] e : events) {
            if (e[0] == 1) {
                swaps.add(new int[] {e[1] - 1, now[e[1] - 1], e[2]});
                now[e[1] - 1] = e[2];
            } else {
                asks.add(new int[] {e[1] - 1, e[2] - 1, swaps.size(), asks.size()});
            }
        }
        int B = Math.max(1, (int) Math.pow(year.length, 2.0 / 3.0));
        asks.sort((a, b) -> {
            if (a[0] / B != b[0] / B) return a[0] - b[0];
            if (a[1] / B != b[1] / B) return a[1] - b[1];
            return (a[1] / B) % 2 == 1 ? b[2] - a[2] : a[2] - b[2];
        });
        int[] out = new int[asks.size()];
        int t = 0;
        for (int[] a : asks) {
            while (lo > a[0]) add(year[--lo]);
            while (hi < a[1]) add(year[++hi]);
            while (lo < a[0]) drop(year[lo++]);
            while (hi > a[1]) drop(year[hi--]);
            while (t < a[2]) {
                put(swaps.get(t)[0], swaps.get(t)[2]);
                t++;
            }
            while (t > a[2]) {
                t--;
                put(swaps.get(t)[0], swaps.get(t)[1]);
            }
            out[a[3]] = series;  // viz: ask
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] start = new int[n];
        for (int i = 0; i < n; i++) start[i] = in.nextInt();
        int[][] events = new int[q][];
        for (int i = 0; i < q; i++) events[i] = new int[] {in.nextInt(), in.nextInt(), in.nextInt()};
        StringBuilder sb = new StringBuilder();
        for (int v : seriesCounts(start, events)) sb.append(v).append('\n');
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
