import java.io.*;
import java.util.*;

public class Main {
    // customers[0] belongs to junction 1; roads[i] = {u, v, w}. Return {kitchen, stranded, extra}.
    static long[] worstClosure(int n, int[] customers, int[] kitchens, int[][] roads) {
        ArrayList<ArrayList<int[]>> out = new ArrayList<>();
        for (int i = 0; i <= n; i++) out.add(new ArrayList<>());
        for (int[] r : roads) out.get(r[0]).add(new int[] {r[1], r[2]});
        long[] t1 = new long[n + 1], t2 = new long[n + 1];
        int[] s1 = new int[n + 1], s2 = new int[n + 1];
        PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        for (int x : kitchens) heap.add(new long[] {0, x, x});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long time = top[0];
            int v = (int) top[1], source = (int) top[2];
            if (s1[v] == 0) {
                s1[v] = source;
                t1[v] = time;
            } else if (s2[v] == 0 && s1[v] != source) {
                s2[v] = source;
                t2[v] = time;
            } else {
                continue;
            }
            for (int[] road : out.get(v))
                if (s2[road[0]] == 0) heap.add(new long[] {time + road[1], road[0], source});  // viz: push
        }
        long[] stranded = new long[n + 1], extra = new long[n + 1];
        for (int v = 1; v <= n; v++) {
            if (s1[v] == 0) continue;
            long people = customers[v - 1];
            if (s2[v] == 0) stranded[s1[v]] += people;  // viz: loss
            else extra[s1[v]] += people * (t2[v] - t1[v]);  // viz: loss2
        }
        int best = 0;
        for (int x : kitchens) {
            if (best == 0 || stranded[x] > stranded[best]
                    || (stranded[x] == stranded[best] && (extra[x] > extra[best] || (extra[x] == extra[best] && x < best))))
                best = x;
        }
        return new long[] {best, stranded[best], extra[best]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[] customers = new int[n], kitchens = new int[k];
        for (int i = 0; i < n; i++) customers[i] = in.nextInt();
        for (int i = 0; i < k; i++) kitchens[i] = in.nextInt();
        int[][] roads = new int[m][3];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < 3; j++) roads[i][j] = in.nextInt();
        long[] a = worstClosure(n, customers, kitchens, roads);
        System.out.println(a[0] + " " + a[1] + " " + a[2]);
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
