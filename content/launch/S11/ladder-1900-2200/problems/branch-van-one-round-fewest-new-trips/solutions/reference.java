import java.io.*;
import java.util.*;

public class Main {
    static int root(int[] p, int x) {
        while (p[x] != x) x = p[x] = p[p[x]];
        return x;
    }

    // from[i] -> to[i] are the transfers. Return the extra trips as {start, end} pairs.
    static List<int[]> addTrips(int n, int[] from, int[] to) {
        int[] balance = new int[n + 1];
        boolean[] used = new boolean[n + 1];
        int[] parent = new int[n + 1];
        for (int i = 0; i <= n; i++) parent[i] = i;
        for (int i = 0; i < from.length; i++) {
            balance[from[i]]++;
            balance[to[i]]--;
            used[from[i]] = true;
            used[to[i]] = true;
            parent[root(parent, from[i])] = root(parent, to[i]);
        }
        int[] index = new int[n + 1];
        Arrays.fill(index, -1);
        List<Integer> some = new ArrayList<>();
        List<ArrayList<Integer>> needStart = new ArrayList<>(), needEnd = new ArrayList<>();
        for (int x = 1; x <= n; x++) {
            if (!used[x]) continue;
            int r = root(parent, x);
            if (index[r] < 0) {
                index[r] = some.size();
                some.add(x);
                needStart.add(new ArrayList<>());
                needEnd.add(new ArrayList<>());
            }
            for (int k = balance[x]; k < 0; k++) needStart.get(index[r]).add(x);
            for (int k = 0; k < balance[x]; k++) needEnd.get(index[r]).add(x);
        }
        int groups = some.size();
        List<int[]> extra = new ArrayList<>();
        if (groups > 1) {
            for (int i = 0; i < groups; i++) {
                int nxt = (i + 1) % groups;
                ArrayList<Integer> s = needStart.get(i), e = needEnd.get(nxt);
                int a = s.isEmpty() ? some.get(i) : s.remove(s.size() - 1);
                int b = e.isEmpty() ? some.get(nxt) : e.remove(e.size() - 1);
                extra.add(new int[] {a, b});  // viz: ring
            }
        }
        List<Integer> starts = new ArrayList<>(), ends = new ArrayList<>();
        for (int i = 0; i < groups; i++) {
            starts.addAll(needStart.get(i));
            ends.addAll(needEnd.get(i));
        }
        for (int i = 0; i < starts.size(); i++) extra.add(new int[] {starts.get(i), ends.get(i)});  // viz: pair
        return extra;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] from = new int[m], to = new int[m];
        for (int i = 0; i < m; i++) {
            from[i] = in.nextInt();
            to[i] = in.nextInt();
        }
        List<int[]> extra = addTrips(n, from, to);
        StringBuilder out = new StringBuilder();
        out.append(extra.size()).append('\n');
        for (int[] e : extra) out.append(e[0]).append(' ').append(e[1]).append('\n');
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
