import java.io.*;
import java.util.*;

public class Main {
    static int[] countsFrom(List<List<Integer>> ferry, int start) {
        int[] rides = new int[ferry.size()];
        Arrays.fill(rides, -1);
        rides[start] = 0;
        int[] order = new int[ferry.size()];
        order[0] = start;
        int size = 1;
        for (int head = 0; head < size; head++) {
            int x = order[head];
            for (int y : ferry.get(x))
                if (rides[y] < 0) {
                    rides[y] = rides[x] + 1;
                    order[size++] = y;
                }
        }
        return rides;
    }

    // Return the numbers of the ferries on some shortest route, in increasing order.
    static List<Integer> ferriesToPaint(int n, int[] u, int[] v, int a, int b) {
        List<List<Integer>> ferry = new ArrayList<>();
        for (int i = 0; i <= n; i++) ferry.add(new ArrayList<>());
        for (int i = 0; i < u.length; i++) {
            ferry.get(u[i]).add(v[i]);
            ferry.get(v[i]).add(u[i]);
        }
        int[] fromA = countsFrom(ferry, a), toB = countsFrom(ferry, b);
        List<Integer> paint = new ArrayList<>();
        int total = fromA[b];
        if (total < 0) return paint;
        for (int i = 0; i < u.length; i++) {
            int x = u[i], y = v[i];  // viz: test
            if (fromA[x] < 0) continue;
            if (fromA[x] + 1 + toB[y] == total || fromA[y] + 1 + toB[x] == total) paint.add(i + 1);
        }
        return paint;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), a = in.nextInt(), b = in.nextInt();
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        List<Integer> paint = ferriesToPaint(n, u, v, a, b);
        System.out.println(paint.size());
        if (!paint.isEmpty()) {
            StringBuilder out = new StringBuilder();
            for (int x : paint) out.append(out.length() == 0 ? "" : " ").append(x);
            System.out.println(out);
        }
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
