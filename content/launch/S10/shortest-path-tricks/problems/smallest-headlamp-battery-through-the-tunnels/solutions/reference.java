import java.io.*;
import java.util.*;

public class Main {
    static boolean reaches(long battery, long[][] rows, int goal, long limit) {
        int count = rows.length;
        long[] best = new long[count];
        Arrays.fill(best, limit + 1);
        boolean[] done = new boolean[count];
        best[0] = 0;
        while (true) {
            int x = -1;
            for (int i = 0; i < count; i++)
                if (!done[i] && (x < 0 || best[i] < best[x])) x = i;
            if (x < 0 || best[x] > limit) return false;
            if (x == goal) return true;
            done[x] = true;
            for (int y = 0; y < count; y++) {
                long step = rows[x][y];
                if (!done[y] && step <= battery && best[x] + step < best[y]) best[y] = best[x] + step;
            }
        }
    }

    // rooms lists the charging junctions, tunnels[i] is {u, v, len}. Return the smallest B, or -1.
    static long smallestBattery(int n, int[] rooms, int[][] tunnels, long limit) {
        List<List<int[]>> near = new ArrayList<>();
        for (int i = 0; i <= n; i++) near.add(new ArrayList<>());
        for (int[] t : tunnels) {
            near.get(t[0]).add(new int[] {t[1], t[2]});
            near.get(t[1]).add(new int[] {t[0], t[2]});
        }
        LinkedHashSet<Integer> set = new LinkedHashSet<>();
        set.add(1);
        set.add(n);
        for (int r : rooms) set.add(r);
        int count = set.size(), goal = n == 1 ? 0 : 1;
        int[] stops = new int[count];
        int at = 0;
        for (int s : set) stops[at++] = s;
        long[][] rows = new long[count][count];
        long[] values = new long[count * count];
        int kept = 0;
        for (int i = 0; i < count; i++) {
            long[] dist = new long[n + 1];
            Arrays.fill(dist, limit + 1);
            PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
            dist[stops[i]] = 0;
            heap.add(new long[] {0, stops[i]});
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
            for (int j = 0; j < count; j++) {
                rows[i][j] = dist[stops[j]];  // viz: row
                if (rows[i][j] <= limit) values[kept++] = rows[i][j];
            }
        }
        Arrays.sort(values, 0, kept);
        if (!reaches(values[kept - 1], rows, goal, limit)) return -1;
        int lo = 0, hi = kept - 1;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (reaches(values[mid], rows, goal, limit)) hi = mid;  // viz: try
            else lo = mid + 1;
        }
        return values[lo];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long limit = in.nextLong();
        int k = in.nextInt();
        int[] rooms = new int[k];
        for (int i = 0; i < k; i++) rooms[i] = in.nextInt();
        int[][] tunnels = new int[m][3];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < 3; j++) tunnels[i][j] = in.nextInt();
        System.out.println(smallestBattery(n, rooms, tunnels, limit));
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
