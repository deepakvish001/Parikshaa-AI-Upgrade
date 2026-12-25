import java.io.*;
import java.util.*;

public class Main {
    // ferry i joins u[i] and v[i]. Return the number of networks.
    static int countNetworks(int n, int[] u, int[] v) {
        List<List<Integer>> ferry = new ArrayList<>();
        for (int i = 0; i <= n; i++) ferry.add(new ArrayList<>());
        for (int i = 0; i < u.length; i++) {
            ferry.get(u[i]).add(v[i]);
            ferry.get(v[i]).add(u[i]);
        }
        int[] seen = new int[n + 1];
        int[] todo = new int[n + 1];
        int networks = 0;
        for (int start = 1; start <= n; start++) {
            if (seen[start] != 0) continue;
            seen[start] = ++networks;
            int top = 0;
            todo[top++] = start;
            while (top > 0) {
                int x = todo[--top];  // viz: visit
                for (int y : ferry.get(x))
                    if (seen[y] == 0) {
                        seen[y] = networks;
                        todo[top++] = y;
                    }
            }
        }
        return networks;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        System.out.println(countNetworks(n, u, v));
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
