import java.io.*;
import java.util.*;

public class Main {
    static long minPayment(int n, int E, int e, int[] a, int[] b, int[] d, int[] c) {
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (x, y) -> Integer.compare(d[x], d[y]));
        PriorityQueue<int[]> heap = new PriorityQueue<>((x, y) -> Integer.compare(x[0], y[0]));
        long time = 0, cost = 0, early = 0;
        for (int i : order) {
            time += a[i];  // viz: order
            if (a[i] > b[i]) heap.add(new int[] {c[i], a[i] - b[i]});
            while (time > d[i]) {
                if (early < E && (heap.isEmpty() || (early + 1) * e < heap.peek()[0])) {
                    long count = Math.min(E - early, time - d[i]);
                    if (!heap.isEmpty()) count = Math.min(count, heap.peek()[0] / e - early);
                    cost += e * count * (2 * early + count + 1) / 2;
                    early += count;
                    time -= count;
                    continue;
                }
                if (heap.isEmpty()) return -1;
                int[] top = heap.peek();
                int take = (int) Math.min(top[1], time - d[i]);
                time -= take;
                cost += (long) take * top[0];
                top[1] -= take;
                if (top[1] == 0) heap.poll();
            }
        }
        return cost;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), E = in.nextInt(), e = in.nextInt();
        int[] a = new int[n], b = new int[n], d = new int[n], c = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
            d[i] = in.nextInt();
            c[i] = in.nextInt();
        }
        System.out.println(minPayment(n, E, e, a, b, d, c));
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
