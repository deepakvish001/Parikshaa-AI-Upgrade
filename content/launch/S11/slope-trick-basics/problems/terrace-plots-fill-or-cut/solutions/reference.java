import java.io.*;
import java.util.*;

public class Main {
    static long levelCost(int[] a, int[] up, int[] down) {
        PriorityQueue<int[]> heap = new PriorityQueue<>((p, q) -> Integer.compare(p[0], q[0]));
        long total = 0;
        for (int i = 0; i < a.length; i++) {
            heap.add(new int[] {a[i], up[i] + down[i]});  // viz: add
            int need = down[i];
            while (need > 0) {
                int[] low = heap.peek();
                int take = Math.min(low[1], need);
                total += (long) take * (a[i] - low[0]);  // viz: pay
                need -= take;
                low[1] -= take;
                if (low[1] == 0) heap.poll();
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n], up = new int[n], down = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) up[i] = in.nextInt();
        for (int i = 0; i < n; i++) down[i] = in.nextInt();
        System.out.println(levelCost(a, up, down));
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
