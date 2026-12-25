import java.io.*;
import java.util.*;

public class Main {
    static long countRecords(int n, int[] parent) {
        long mod = 1000000007L;
        long[] inverse = new long[n + 2];
        inverse[1] = 1;
        for (int i = 2; i <= n; i++) inverse[i] = (mod - mod / i) * inverse[(int) (mod % i)] % mod;
        List<List<Integer>> below = new ArrayList<>();
        for (int i = 0; i <= n; i++) below.add(new ArrayList<>());
        int[] name = new int[n + 1];
        HashMap<List<Integer>, Integer> known = new HashMap<>();
        long ways = 1;
        for (int v = n; v >= 1; v--) {
            List<Integer> kids = below.get(v);
            Collections.sort(kids);
            int run = 0, last = -1, i = 0;
            for (int shape : kids) {
                run = shape == last ? run + 1 : 1;
                last = shape;
                ways = ways * ++i % mod * inverse[run] % mod;
            }
            name[v] = known.computeIfAbsent(kids, key -> known.size());  // viz: name
            if (v > 1) below.get(parent[v]).add(name[v]);
        }
        return ways;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] parent = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        System.out.println(countRecords(n, parent));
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
