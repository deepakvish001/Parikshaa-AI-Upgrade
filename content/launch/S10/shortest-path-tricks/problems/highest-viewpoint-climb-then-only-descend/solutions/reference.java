import java.io.*;
import java.util.*;

public class Main {
    static long[] climb(int start, int[] height, List<List<int[]>> near) {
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
                if (height[e[0]] >= height[x] && top[0] + e[1] < dist[e[0]]) {
                    dist[e[0]] = top[0] + e[1];  // viz: climb
                    heap.add(new long[] {dist[e[0]], e[0]});
                }
            }
        }
        return dist;
    }

    // height[1..n], paths[i] is {u, v, len}. Return {summit height, length} or {-1, -1}.
    static long[] bestView(int n, int[] height, int[][] paths, long limit) {
        List<List<int[]>> near = new ArrayList<>();
        for (int i = 0; i <= n; i++) near.add(new ArrayList<>());
        for (int[] p : paths) {
            near.get(p[0]).add(new int[] {p[1], p[2]});
            near.get(p[1]).add(new int[] {p[0], p[2]});
        }
        long[] first = climb(1, height, near), second = climb(n, height, near);
        long high = -1, length = -1;
        for (int x = 1; x <= n; x++) {
            long total = first[x] + second[x];
            if (total <= limit && (height[x] > high || (height[x] == high && total < length))) {
                high = height[x];
                length = total;
            }
        }
        return new long[] {high, length};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long limit = in.nextLong();
        int[] height = new int[n + 1];
        for (int i = 1; i <= n; i++) height[i] = in.nextInt();
        int[][] paths = new int[m][3];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < 3; j++) paths[i][j] = in.nextInt();
        long[] answer = bestView(n, height, paths, limit);
        if (answer[0] < 0) System.out.println(-1);
        else System.out.println(answer[0] + " " + answer[1]);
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
