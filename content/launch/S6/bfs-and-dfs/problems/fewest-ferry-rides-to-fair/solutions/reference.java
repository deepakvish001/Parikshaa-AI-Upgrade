import java.io.*;
import java.util.*;

public class Main {
    // Return the fewest rides from island 1 to island t, or -1.
    static int fewestRides(int n, int[] u, int[] v, int t) {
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
            for (int y : ferry.get(x))  // viz: visit
                if (rides[y] < 0) {
                    rides[y] = rides[x] + 1;
                    order[size++] = y;
                }
        }
        return rides[t];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), t = in.nextInt();
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        System.out.println(fewestRides(n, u, v, t));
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
