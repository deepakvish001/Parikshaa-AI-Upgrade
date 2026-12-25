import java.io.*;
import java.util.*;

public class Main {
    // Return the grades of the best choice, or an empty array when k crates cannot be chosen.
    static int[] bestRow(int k, int[] a, int[] d) {
        int n = a.length;
        int[] chain = new int[n];
        int[] after = new int[n + 1];
        for (int i = n - 1; i >= 0; i--) {
            chain[i] = 1 + after[Math.min(n, i + d[i])];  // viz: chain
            after[i] = Math.max(after[i + 1], chain[i]);
        }
        if (after[0] < k) return new int[0];
        List<List<Integer>> ready = new ArrayList<>();
        for (int r = 0; r <= k; r++) ready.add(new ArrayList<>());
        for (int i = 0; i < n; i++) ready.get(Math.min(k, chain[i])).add(i);
        PriorityQueue<int[]> heap = new PriorityQueue<>((x, y) -> x[0] != y[0] ? y[0] - x[0] : x[1] - y[1]);
        int[] row = new int[k];
        int start = 0;
        for (int need = k; need >= 1; need--) {
            for (int i : ready.get(need)) heap.add(new int[] {a[i], i + d[i], i});
            while (heap.peek()[2] < start) heap.poll();
            int[] top = heap.poll();
            start = top[1];
            row[k - need] = top[0];  // viz: take
        }
        return row;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        int[] d = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) d[i] = in.nextInt();
        int[] row = bestRow(k, a, d);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < row.length; i++) out.append(i > 0 ? " " : "").append(row[i]);
        System.out.println(row.length == 0 ? "-1" : out.toString());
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
