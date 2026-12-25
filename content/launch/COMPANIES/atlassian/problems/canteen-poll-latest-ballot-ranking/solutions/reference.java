import java.io.*;
import java.util.*;

public class Main {
    // ballots[t] holds the dishes of ballot t (0-based). Return the dishes, best first.
    static int[] rankDishes(int n, int m, int[] voters, int[][] ballots) {
        HashMap<Integer, Integer> current = new HashMap<>();
        int[][] count = new int[m + 1][3];
        int[] when = new int[m + 1];
        for (int t = 0; t < n; t++) {
            Integer at = current.get(voters[t]);
            int[] old = at == null ? new int[0] : ballots[at];
            int[] fresh = ballots[t];
            HashMap<Integer, int[]> before = new HashMap<>();
            for (int d : old) before.put(d, count[d].clone());
            for (int d : fresh) before.put(d, count[d].clone());
            for (int p = 0; p < old.length; p++) count[old[p]][p]--;
            for (int p = 0; p < fresh.length; p++) count[fresh[p]][p]++;
            current.put(voters[t], t);  // viz: ballot
            for (int d : before.keySet()) {
                if (!Arrays.equals(count[d], before.get(d))) {
                    when[d] = t + 1;  // viz: stamp
                }
            }
        }
        Integer[] order = new Integer[m];
        for (int i = 0; i < m; i++) order[i] = i + 1;
        Arrays.sort(order, (a, b) -> {
            for (int p = 0; p < 3; p++) if (count[a][p] != count[b][p]) return count[b][p] - count[a][p];
            if (when[a] != when[b]) return when[a] - when[b];
            return a - b;
        });
        int[] result = new int[m];
        for (int i = 0; i < m; i++) result[i] = order[i];
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] voters = new int[n];
        int[][] ballots = new int[n][];
        for (int t = 0; t < n; t++) {
            voters[t] = in.nextInt();
            ballots[t] = new int[in.nextInt()];
            for (int p = 0; p < ballots[t].length; p++) ballots[t][p] = in.nextInt();
        }
        int[] order = rankDishes(n, m, voters, ballots);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < order.length; i++) out.append(i > 0 ? " " : "").append(order[i]);
        System.out.println(out);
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
