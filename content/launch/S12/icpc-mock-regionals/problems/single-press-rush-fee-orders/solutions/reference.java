import java.io.*;
import java.util.*;

public class Main {
    static long cheapestRush(int n, int[] t, int[] d, int[] r, int[] c) {
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        java.util.Arrays.sort(order, (a, b) -> Integer.compare(d[a], d[b]));
        java.util.PriorityQueue<int[]> heap = new java.util.PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        long now = 0, money = 0;
        for (int i : order) {
            now += t[i];
            heap.add(new int[] {c[i], r[i]});  // viz: push
            while (now > d[i]) {
                if (heap.isEmpty()) return -1;
                int[] top = heap.peek();
                long cut = Math.min((long) top[1], now - d[i]);
                now -= cut;
                money += cut * top[0];  // viz: cut
                top[1] -= (int) cut;
                if (top[1] == 0) heap.poll();
            }
        }
        return money;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] t = new int[n], d = new int[n], r = new int[n], c = new int[n];
        for (int i = 0; i < n; i++) {
            t[i] = in.nextInt();
            d[i] = in.nextInt();
            r[i] = in.nextInt();
            c[i] = in.nextInt();
        }
        System.out.println(cheapestRush(n, t, d, r, c));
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
