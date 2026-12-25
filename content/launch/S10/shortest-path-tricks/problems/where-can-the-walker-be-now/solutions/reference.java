import java.io.*;
import java.util.*;

public class Main {
    static long[] distancesFrom(int start, List<List<int[]>> near) {
        long[] dist = new long[near.size()];
        Arrays.fill(dist, (long) 1e18);
        PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        dist[start] = 0;
        heap.add(new long[] {0, start});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            int x = (int) top[1];
            if (top[0] > dist[x]) continue;
            for (int[] e : near.get(x)) {
                if (top[0] + e[1] < dist[e[0]]) {
                    dist[e[0]] = top[0] + e[1];
                    heap.add(new long[] {dist[e[0]], e[0]});
                }
            }
        }
        return dist;
    }

    // how many values of the sorted array are below x (or at most x)
    static int below(long[] a, int size, long x, boolean orEqual) {
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (a[mid] < x || (orEqual && a[mid] == x)) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    // tracks[i] is {u, v, w}. Return one count for every value of asked.
    static int[] placesAfter(int n, int[][] tracks, long[] asked) {
        List<List<int[]>> near = new ArrayList<>();
        for (int i = 0; i <= n; i++) near.add(new ArrayList<>());
        for (int[] t : tracks) {
            near.get(t[0]).add(new int[] {t[1], t[2]});
            near.get(t[1]).add(new int[] {t[0], t[2]});
        }
        long[] first = distancesFrom(1, near), last = distancesFrom(n, near);
        long total = first[n];
        int[] out = new int[asked.length];
        if (total >= (long) 1e18) return out;
        long[] starts = new long[2 * tracks.length], ends = new long[2 * tracks.length], at = new long[n];
        int kept = 0, villages = 0;
        for (int[] t : tracks) {
            for (int side = 0; side < 2; side++) {
                int a = t[side], b = t[1 - side];
                if (first[a] + t[2] + last[b] == total) {
                    starts[kept] = first[a];  // viz: keep
                    ends[kept++] = first[a] + t[2];
                }
            }
        }
        for (int v = 1; v <= n; v++)
            if (first[v] + last[v] == total) at[villages++] = first[v];
        Arrays.sort(starts, 0, kept);
        Arrays.sort(ends, 0, kept);
        Arrays.sort(at, 0, villages);
        for (int i = 0; i < asked.length; i++) {
            long x = asked[i];
            int inside = below(starts, kept, x, false) - below(ends, kept, x, true);
            out[i] = inside + below(at, villages, x, true) - below(at, villages, x, false);  // viz: ask
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] tracks = new int[m][3];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < 3; j++) tracks[i][j] = in.nextInt();
        long[] asked = new long[q];
        for (int i = 0; i < q; i++) asked[i] = in.nextLong();
        StringBuilder text = new StringBuilder();
        for (int c : placesAfter(n, tracks, asked)) text.append(c).append(' ');
        System.out.println(text.toString().trim());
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
