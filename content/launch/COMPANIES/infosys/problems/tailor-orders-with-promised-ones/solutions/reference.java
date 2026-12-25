import java.io.*;
import java.util.*;

public class Main {
    static long[] planOrders(int n, int[] d, int[] D, int[] m) {
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (a, b) -> Integer.compare(D[a], D[b]));
        PriorityQueue<Integer> free = new PriorityQueue<>(Collections.reverseOrder());
        long time = 0;
        int accepted = 0;
        for (int i : order) {
            time += d[i];
            accepted++;
            if (m[i] == 0) free.add(d[i]);  // viz: take
            while (time > D[i]) {
                if (free.isEmpty()) return null;
                time -= free.poll();        // viz: drop
                accepted--;
            }
        }
        return new long[] {accepted, time};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] d = new int[n], D = new int[n], m = new int[n];
        for (int i = 0; i < n; i++) {
            d[i] = in.nextInt();
            D[i] = in.nextInt();
            m[i] = in.nextInt();
        }
        long[] ans = planOrders(n, d, D, m);
        if (ans == null) System.out.println(-1);
        else System.out.println(ans[0] + " " + ans[1]);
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
