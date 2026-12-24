import java.io.*;
import java.util.*;

public class Main {
    static int fewestFrom(List<List<Integer>> ferry, int start, int goal) {
        int[] rides = new int[ferry.size()];
        Arrays.fill(rides, -1);
        rides[start] = 0;
        int[] order = new int[ferry.size()];
        order[0] = start;
        int size = 1;
        for (int head = 0; head < size; head++) {
            int x = order[head];
            for (int y : ferry.get(x))  // viz: visit
                if (rides[y] < 0) {
                    rides[y] = rides[x] + 1;
                    order[size++] = y;
                }
        }
        return rides[goal];
    }

    // ferry i goes from u[i] to v[i]. Return the fewest rides there and back, or -1.
    static int roundTrip(int n, int[] u, int[] v, int t) {
        List<List<Integer>> ferry = new ArrayList<>();
        for (int i = 0; i <= n; i++) ferry.add(new ArrayList<>());
        for (int i = 0; i < u.length; i++) ferry.get(u[i]).add(v[i]);
        int go = fewestFrom(ferry, 1, t);
        int back = fewestFrom(ferry, t, 1);
        return go < 0 || back < 0 ? -1 : go + back;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), t = in.nextInt();
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        System.out.println(roundTrip(n, u, v, t));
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
