import java.io.*;
import java.util.*;

public class Main {
    // Return {island, rides} for the closest doctor island, or {-1, -1}.
    static int[] nearestDoctor(int n, int[] u, int[] v, int s, int[] d) {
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
        int island = -1, count = -1;
        for (int c : d) {
            if (rides[c] < 0) continue;
            if (island < 0 || rides[c] < count || (rides[c] == count && c < island)) {
                island = c;
                count = rides[c];
            }
        }
        return new int[] {island, count};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), s = in.nextInt(), k = in.nextInt();
        int[] d = new int[k];
        for (int i = 0; i < k; i++) d[i] = in.nextInt();
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        int[] answer = nearestDoctor(n, u, v, s, d);
        System.out.println(answer[0] < 0 ? "-1" : answer[0] + " " + answer[1]);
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
