import java.io.*;
import java.util.*;

public class Main {
    // a[1..n] is the row (a[0] is not used). Return the swaps as pairs of slots.
    static List<int[]> sortStones(int n, int[] a) {
        int[] after = a.clone(), before = new int[n + 1];
        for (int slot = 1; slot <= n; slot++) before[after[slot]] = slot;
        List<int[]> swaps = new ArrayList<>(), joins = new ArrayList<>();
        List<Integer> oddOnly = new ArrayList<>(), evenOnly = new ArrayList<>();
        boolean[] seen = new boolean[n + 1], done = new boolean[n + 1];
        for (int start = 1; start <= n; start++) {
            if (seen[start]) continue;
            int odds = 0, size = 0;
            for (int x = start; !seen[x]; x = after[x]) {
                seen[x] = true;
                odds += x % 2;
                size++;
            }
            if (size > 1 && odds == size) oddOnly.add(start);
            if (size > 1 && odds == 0) evenOnly.add(start);
        }
        int both = Math.min(oddOnly.size(), evenOnly.size());
        for (int i = 0; i < Math.max(oddOnly.size(), evenOnly.size()); i++) {
            if (i < both) joins.add(new int[] {oddOnly.get(i), evenOnly.get(i)});
            else if (i < oddOnly.size()) joins.add(new int[] {oddOnly.get(i), 2});
            else joins.add(new int[] {evenOnly.get(i), 1});
        }
        for (int[] pair : joins) {
            int u = pair[0], v = pair[1];
            int p = before[u], r = before[v];
            swaps.add(new int[] {p, r});  // viz: join
            after[p] = v;
            after[r] = u;
            before[v] = p;
            before[u] = r;
        }
        for (int start = 1; start <= n; start++) {
            if (done[start]) continue;
            int[] cnt = new int[2];
            for (int x = start; !done[x]; x = after[x]) {
                done[x] = true;
                cnt[x % 2]++;
            }
            int y = start, size = cnt[0] + cnt[1];
            while (size > 1) {
                int x = before[y];
                if (size == 2 || (x % 2 != y % 2 && cnt[x % 2] >= 2)) {
                    int w = before[x];
                    swaps.add(new int[] {w, x});  // viz: home
                    after[w] = y;
                    before[y] = w;
                    cnt[x % 2]--;
                    size--;
                } else {
                    y = x;
                }
            }
        }
        return swaps;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n + 1];
        for (int i = 1; i <= n; i++) a[i] = in.nextInt();
        List<int[]> swaps = sortStones(n, a);
        StringBuilder out = new StringBuilder().append(swaps.size()).append('\n');
        for (int[] s : swaps) out.append(s[0]).append(' ').append(s[1]).append('\n');
        System.out.print(out);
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
