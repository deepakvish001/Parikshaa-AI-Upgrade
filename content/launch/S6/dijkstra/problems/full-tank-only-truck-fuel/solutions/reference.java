import java.io.*;
import java.util.*;

public class Main {
    // price[1..n] are pump prices, roads are {u, v, len}. Return the least money, or -1.
    static long fullTankTrip(int n, int cap, int[] price, int[][] roads) {
        List<List<int[]>> graph = new ArrayList<>();
        for (int i = 0; i <= n; i++) graph.add(new ArrayList<>());
        for (int[] r : roads) {
            graph.get(r[0]).add(new int[] {r[1], r[2]});
            graph.get(r[1]).add(new int[] {r[0], r[2]});
        }
        int size = cap + 1;
        long[] money = new long[(n + 1) * size];
        Arrays.fill(money, -1);
        PriorityQueue<long[]> heap = new PriorityQueue<>(Comparator.comparingLong(a -> a[0]));
        money[size] = 0;
        heap.add(new long[] {0, size});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long d = top[0];
            int state = (int) top[1];
            if (d > money[state]) continue;
            int u = state / size, f = state % size;
            if (u == n) return d;
            if (f < cap) {
                long nd = d + (long) price[u] * (cap - f);
                int into = u * size + cap;
                if (money[into] == -1 || nd < money[into]) {
                    money[into] = nd;  // viz: fill
                    heap.add(new long[] {nd, into});
                }
            }
            for (int[] edge : graph.get(u)) {
                if (edge[1] > f) continue;
                int into = edge[0] * size + f - edge[1];
                if (money[into] == -1 || d < money[into]) {
                    money[into] = d;  // viz: drive
                    heap.add(new long[] {d, into});
                }
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), cap = in.nextInt();
        int[] price = new int[n + 1];
        for (int i = 1; i <= n; i++) price[i] = in.nextInt();
        int[][] roads = new int[m][3];
        for (int[] r : roads)
            for (int i = 0; i < 3; i++) r[i] = in.nextInt();
        System.out.println(fullTankTrip(n, cap, price, roads));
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
