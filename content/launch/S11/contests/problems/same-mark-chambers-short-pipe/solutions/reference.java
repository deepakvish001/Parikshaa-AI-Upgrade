import java.io.*;
import java.util.*;

public class Main {
    // parent[i] and mark[i] are for chamber i (index 0 unused). Return n answers.
    static int[] shortestPipes(int n, int[] parent, int[] mark) {
        final int far = 1000000000;
        int[] depth = new int[n + 1];
        int[] best = new int[n + 1];
        List<HashMap<Integer, Integer>> near = new ArrayList<>();
        near.add(null);
        for (int v = 1; v <= n; v++) {
            if (v > 1) depth[v] = depth[parent[v]] + 1;
            best[v] = far;
            HashMap<Integer, Integer> one = new HashMap<>(2);
            one.put(mark[v], depth[v]);
            near.add(one);
        }
        for (int v = n; v > 1; v--) {
            int p = parent[v];
            HashMap<Integer, Integer> big = near.get(p), small = near.get(v);
            if (big.size() < small.size()) {
                HashMap<Integer, Integer> other = big;
                big = small;
                small = other;
            }
            int found = Math.min(best[p], best[v]);
            for (Map.Entry<Integer, Integer> entry : small.entrySet()) {
                Integer there = big.get(entry.getKey());
                int d = entry.getValue();
                if (there != null) {
                    found = Math.min(found, d + there - 2 * depth[p]);
                    if (d < there) big.put(entry.getKey(), d);
                } else {
                    big.put(entry.getKey(), d);
                }
            }
            best[p] = found;
            near.set(p, big);
            near.set(v, null);  // viz: merge
        }
        int[] answer = new int[n];
        for (int v = 1; v <= n; v++) answer[v - 1] = best[v] < far ? best[v] : -1;
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] mark = new int[n + 1];
        int[] parent = new int[n + 1];
        for (int i = 1; i <= n; i++) mark[i] = in.nextInt();
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        int[] answer = shortestPipes(n, parent, mark);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(answer[i]).append(i + 1 < n ? " " : "\n");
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
