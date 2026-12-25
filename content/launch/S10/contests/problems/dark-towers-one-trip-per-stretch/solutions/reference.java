import java.io.*;
import java.util.*;

public class Main {
    static int[] dark, tree, mark;
    static int n;

    static int total(int i) {
        int s = 0;
        for (; i > 0; i &= i - 1) s += tree[i];
        return s;
    }

    static void refresh(int i) {
        if (i > n) return;
        int now = dark[i] == 1 && dark[i - 1] == 0 ? 1 : 0;
        if (now == mark[i]) return;
        for (int j = i; j <= n; j += j & -j) tree[j] += now - mark[i];
        mark[i] = now;
    }

    // queries[k] = {1, i, 0} or {2, l, r}; towers are numbered from 1.
    static List<Integer> countTrips(String lamps, int[][] queries) {
        n = lamps.length();
        dark = new int[n + 2];
        tree = new int[n + 1];
        mark = new int[n + 1];
        for (int i = 1; i <= n; i++) dark[i] = lamps.charAt(i - 1) - '0';
        for (int i = 1; i <= n; i++) refresh(i);
        List<Integer> out = new ArrayList<>();
        for (int[] query : queries) {
            if (query[0] == 1) {
                int i = query[1];
                dark[i] ^= 1;
                refresh(i);  // viz: flip
                refresh(i + 1);
            } else {
                int l = query[1], r = query[2];
                out.add(dark[l] + total(r) - total(l));  // viz: ask
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int size = in.nextInt(), q = in.nextInt();
        String lamps = in.next();
        int[][] queries = new int[q][3];
        for (int[] query : queries) {
            query[0] = in.nextInt();
            query[1] = in.nextInt();
            if (query[0] == 2) query[2] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int x : countTrips(lamps, queries)) sb.append(x).append('\n');
        System.out.print(sb);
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
