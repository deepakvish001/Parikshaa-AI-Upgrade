import java.io.*;
import java.util.*;

public class Main {
    // routes[j] = {u, v, c, w}. Return the times for islands 2..n.
    static long[] quickest(int n, int[][] routes) {
        List<List<int[]>> near = new ArrayList<>();
        for (int i = 0; i <= n; i++) near.add(new ArrayList<>());
        for (int[] r : routes) {
            near.get(r[0]).add(new int[] {r[1], r[2], r[3]});
            near.get(r[1]).add(new int[] {r[0], r[2], r[3]});
        }
        long[] best = new long[n + 1];
        Arrays.fill(best, -1);
        int[] first = new int[n + 1], used = new int[n + 1];
        Arrays.fill(first, -1);
        PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        heap.add(new long[] {0, 1, 0});
        while (!heap.isEmpty()) {
            long[] head = heap.poll();
            long time = head[0];
            int x = (int) head[1], company = (int) head[2];
            if (used[x] == 2 || first[x] == company) continue;
            if (used[x] == 0) {
                first[x] = company;
                best[x] = time;  // viz: reach
            }
            used[x] += x > 1 ? 1 : 2;
            for (int[] e : near.get(x))
                if (e[1] != company && used[e[0]] < 2 && first[e[0]] != e[1]) heap.add(new long[] {time + e[2], e[0], e[1]});
        }
        return Arrays.copyOfRange(best, 2, n + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] routes = new int[m][4];
        for (int[] r : routes)
            for (int j = 0; j < 4; j++) r[j] = in.nextInt();
        StringBuilder text = new StringBuilder();
        for (long t : quickest(n, routes)) text.append(t).append(' ');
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
