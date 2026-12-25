import java.io.*;
import java.util.*;

public class Main {
    static int closestAges(int n, int[] parent, int[] age) {
        int[] gen = new int[n + 1];
        for (int i = 2; i <= n; i++) gen[i] = gen[parent[i]] + 1;
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i + 1;
        Arrays.sort(order, (x, y) -> gen[x] != gen[y] ? Integer.compare(gen[x], gen[y]) : Integer.compare(age[x], age[y]));
        int best = -1;
        for (int at = 1; at < n; at++) {
            int a = order[at - 1], b = order[at];
            boolean usable = gen[a] == gen[b] && parent[a] != parent[b];  // viz: look
            if (usable && (best < 0 || age[b] - age[a] < best)) best = age[b] - age[a];
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] age = new int[n + 1];
        int[] parent = new int[n + 1];
        for (int i = 1; i <= n; i++) age[i] = in.nextInt();
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        System.out.println(closestAges(n, parent, age));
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
