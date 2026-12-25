import java.io.*;
import java.util.*;

public class Main {
    static void add(int[] t, int i, int v) {
        for (; i < t.length; i += i & -i) t[i] += v;
    }

    static int total(int[] t, int i) {
        int s = 0;
        for (; i > 0; i -= i & -i) s += t[i];
        return s;
    }

    // log[i] is the house of entry i + 1. ls[j], rs[j] are 1-based.
    static int[] repeatHouses(int[] log, int k, int[] ls, int[] rs) {
        int n = log.length, q = ls.length;
        int[] tree = new int[n + 1], answer = new int[q], head = new int[n + 1], link = new int[q];
        Arrays.fill(head, -1);
        for (int j = 0; j < q; j++) {
            link[j] = head[rs[j]];
            head[rs[j]] = j;
        }
        HashMap<Integer, ArrayList<Integer>> where = new HashMap<>();
        for (int r = 1; r <= n; r++) {
            ArrayList<Integer> spots = where.computeIfAbsent(log[r - 1], x -> new ArrayList<>());
            spots.add(r);  // viz: entry
            int m = spots.size();
            if (m >= k) add(tree, spots.get(m - k), 1);  // viz: mark
            if (m > k) add(tree, spots.get(m - k - 1), -1);
            for (int j = head[r]; j >= 0; j = link[j]) answer[j] = total(tree, r) - total(tree, ls[j] - 1);  // viz: ask
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt(), k = in.nextInt();
        int[] log = new int[n], ls = new int[q], rs = new int[q];
        for (int i = 0; i < n; i++) log[i] = in.nextInt();
        for (int i = 0; i < q; i++) {
            ls[i] = in.nextInt();
            rs[i] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int x : repeatHouses(log, k, ls, rs)) sb.append(x).append('\n');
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
