import java.io.*;
import java.util.*;

public class Main {
    // Return the chosen route from 1 to n, or an empty array.
    static int[] bookRoute(int n, int[] u, int[] v) {
        List<List<Integer>> ferry = new ArrayList<>();
        for (int i = 0; i <= n; i++) ferry.add(new ArrayList<>());
        for (int i = 0; i < u.length; i++) {
            ferry.get(u[i]).add(v[i]);
            ferry.get(v[i]).add(u[i]);
        }
        int[] rides = new int[n + 1];
        Arrays.fill(rides, -1);
        rides[1] = 0;
        int[] order = new int[n + 1];
        order[0] = 1;
        int size = 1;
        for (int head = 0; head < size; head++) {
            int x = order[head];
            for (int y : ferry.get(x))
                if (rides[y] < 0) {
                    rides[y] = rides[x] + 1;
                    order[size++] = y;  // viz: found
                }
        }
        if (rides[n] < 0) return new int[0];
        int[] route = new int[rides[n] + 1];
        route[rides[n]] = n;
        for (int at = rides[n]; at > 0; at--) {
            int x = route[at], back = n + 1;
            for (int y : ferry.get(x))
                if (rides[y] == rides[x] - 1 && y < back) back = y;
            route[at - 1] = back;  // viz: step
        }
        return route;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        int[] route = bookRoute(n, u, v);
        if (route.length == 0) {
            System.out.println(-1);
        } else {
            StringBuilder out = new StringBuilder();
            for (int x : route) out.append(out.length() == 0 ? "" : " ").append(x);
            System.out.println(route.length - 1);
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
