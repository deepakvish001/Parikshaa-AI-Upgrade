import java.io.*;
import java.util.*;

public class Main {
    // Return how many islands need exactly k rides from island s.
    static int islandsAtRides(int n, int[] u, int[] v, int s, int k) {
        List<List<Integer>> ferry = new ArrayList<>();
        for (int i = 0; i <= n; i++) ferry.add(new ArrayList<>());
        for (int i = 0; i < u.length; i++) {
            ferry.get(u[i]).add(v[i]);
            ferry.get(v[i]).add(u[i]);
        }
        int[] rides = new int[n + 1];
        Arrays.fill(rides, -1);
        rides[s] = 0;
        int[] order = new int[n + 1];
        order[0] = s;
        int size = 1;
        for (int head = 0; head < size; head++) {
            int x = order[head];
            for (int y : ferry.get(x))  // viz: visit
                if (rides[y] < 0) {
                    rides[y] = rides[x] + 1;
                    order[size++] = y;
                }
        }
        int total = 0;
        for (int i = 0; i < size; i++)
            if (rides[order[i]] == k) total++;
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), s = in.nextInt(), k = in.nextInt();
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        System.out.println(islandsAtRides(n, u, v, s, k));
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
