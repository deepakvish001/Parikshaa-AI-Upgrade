import java.io.*;
import java.util.*;

public class Main {
    // roads[i] is {u, v, len, open, close}. Return the latest start minute, or -1.
    static long latestStart(int n, long deadline, long[][] roads) {
        List<List<long[]>> near = new ArrayList<>();
        for (int i = 0; i <= n; i++) near.add(new ArrayList<>());
        for (long[] r : roads) {
            near.get((int) r[0]).add(new long[] {r[1], r[2], r[3], r[4]});
            near.get((int) r[1]).add(new long[] {r[0], r[2], r[3], r[4]});
        }
        long[] late = new long[n + 1];
        Arrays.fill(late, -1);
        late[n] = deadline;
        PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> Long.compare(b[0], a[0]));
        heap.add(new long[] {deadline, n});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            int v = (int) top[1];
            if (top[0] < late[v]) continue;
            for (long[] e : near.get(v)) {
                long leave = Math.min(e[3], late[v]) - e[1];  // viz: road
                if (leave >= e[2] && leave > late[(int) e[0]]) {
                    late[(int) e[0]] = leave;
                    heap.add(new long[] {leave, e[0]});
                }
            }
        }
        return late[1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long deadline = in.nextLong();
        long[][] roads = new long[m][5];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < 5; j++) roads[i][j] = in.nextLong();
        System.out.println(latestStart(n, deadline, roads));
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
