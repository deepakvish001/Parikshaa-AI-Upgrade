import java.io.*;
import java.util.*;

public class Main {
    static long mix(long x) {
        x += 0x9E3779B97F4A7C15L;
        x = (x ^ (x >>> 30)) * 0xBF58476D1CE4E5B9L;
        x = (x ^ (x >>> 27)) * 0x94D049BB133111EBL;
        return x ^ (x >>> 31);
    }

    static List<Integer> plotCounts(int n, int[] parent) {
        int[] size = new int[n + 1], gates = new int[n];
        Arrays.fill(size, 1);
        for (int v = n; v > 1; v--) size[parent[v]] += size[v];
        List<Integer> good = new ArrayList<>();
        long[] code = new long[n + 1];
        for (int s = n; s >= 1; s--) {
            if (n % s != 0) continue;
            int m = 0;
            for (int v = 1; v <= n; v++) if (size[v] % s == 0) gates[m++] = v;  // viz: cut
            if (m != n / s) continue;
            Arrays.fill(code, 1);
            for (int v = n; v > 1; v--)
                if (size[v] % s != 0) {
                    int p = parent[v];
                    code[p] += mix(code[v]);
                }
            boolean same = true;
            for (int i = 0; i < m; i++)
                if (code[gates[i]] != code[1]) same = false;
            if (same) good.add(n / s);
        }
        return good;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] parent = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        List<Integer> good = plotCounts(n, parent);
        System.out.println(good.size());
        StringBuilder text = new StringBuilder();
        for (int i = 0; i < good.size(); i++) text.append(i > 0 ? " " : "").append(good.get(i));
        System.out.println(text);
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
