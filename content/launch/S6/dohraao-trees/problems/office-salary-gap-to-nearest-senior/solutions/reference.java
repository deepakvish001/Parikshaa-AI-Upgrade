import java.io.*;
import java.util.*;

public class Main {
    static long totalGap(int n, int[] parent, int[] salary) {
        List<List<Integer>> children = new ArrayList<>();
        for (int i = 0; i <= n; i++) children.add(new ArrayList<>());
        for (int i = 2; i <= n; i++) children.get(parent[i]).add(i);
        TreeMap<Integer, Integer> seen = new TreeMap<>();
        long total = 0;
        int[] stack = new int[2 * n + 1];
        int size = 0;
        stack[size++] = 1;
        while (size > 0) {
            int node = stack[--size];
            if (node < 0) {
                int gone = salary[-node];
                if (seen.merge(gone, -1, Integer::sum) == 0) seen.remove(gone);
                continue;
            }
            int mine = salary[node];
            if (!seen.isEmpty()) {
                long best = Long.MAX_VALUE;
                Integer above = seen.ceilingKey(mine);
                Integer below = seen.floorKey(mine);
                if (above != null) best = above - mine;
                if (below != null) best = Math.min(best, mine - below);
                total += best;  // viz: gap
            }
            seen.merge(mine, 1, Integer::sum);
            stack[size++] = -node;
            for (int c : children.get(node)) stack[size++] = c;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] salary = new int[n + 1];
        int[] parent = new int[n + 1];
        for (int i = 1; i <= n; i++) salary[i] = in.nextInt();
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        System.out.println(totalGap(n, parent, salary));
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
