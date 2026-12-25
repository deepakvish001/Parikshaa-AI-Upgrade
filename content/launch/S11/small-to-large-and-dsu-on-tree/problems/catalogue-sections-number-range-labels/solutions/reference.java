import java.io.*;
import java.util.*;

public class Main {
    // parent[i] and num[i] are for sections 1..n (index 0 unused). Return the answers of 1..n.
    static int[] rangeCounts(int n, int[] parent, int[] num) {
        @SuppressWarnings("unchecked")
        HashSet<Integer>[] bag = new HashSet[n + 1];
        for (int v = 0; v <= n; v++) bag[v] = new HashSet<>();
        int[] ranges = new int[n + 1];
        int[] answer = new int[n];
        for (int v = n; v >= 1; v--) {
            add(bag[v], ranges, v, num[v]);  // viz: own
            answer[v - 1] = ranges[v];
            if (v == 1) break;
            int p = parent[v];
            if (bag[v].size() > bag[p].size()) {
                HashSet<Integer> s = bag[v];
                bag[v] = bag[p];
                bag[p] = s;
                int r = ranges[v];
                ranges[v] = ranges[p];
                ranges[p] = r;
            }
            for (int x : bag[v]) add(bag[p], ranges, p, x);
            bag[v] = null;
        }
        return answer;
    }
    static void add(HashSet<Integer> s, int[] ranges, int v, int x) {
        if (s.contains(x)) return;
        ranges[v] += 1 - (s.contains(x - 1) ? 1 : 0) - (s.contains(x + 1) ? 1 : 0);
        s.add(x);  // viz: pour
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] parent = new int[n + 1];
        int[] num = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 1; i <= n; i++) num[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int a : rangeCounts(n, parent, num)) out.append(a).append(' ');
        System.out.println(out.toString().trim());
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
