import java.io.*;
import java.util.*;

public class Main {
    // lamp[s] is 0 or 1; go[s][j] is the next setting (all from 0). Return {sum, never}.
    static long[] tellApart(int n, int m, int[] lamp, int[][] go) {
        int side = Math.max(n, 2);
        int[] id = new int[side * side], stamp = new int[side * side];
        int[] group = lamp.clone();
        List<Long> together = new ArrayList<>();
        int clock = 0;
        while (true) {
            long[] members = new long[side];
            for (int g : group) members[g]++;
            long pairs = 0;
            for (long k : members) pairs += k * (k - 1) / 2;
            if (!together.isEmpty() && together.get(together.size() - 1) == pairs) break;
            together.add(pairs);  // viz: round
            int[] fresh = group.clone();
            for (int j = 0; j < m; j++) {
                clock++;
                int used = 0;
                for (int s = 0; s < n; s++) {
                    int key = fresh[s] * side + group[go[s][j]];
                    if (stamp[key] != clock) {
                        stamp[key] = clock;
                        id[key] = used++;
                    }
                    fresh[s] = id[key];
                }
            }
            group = fresh;
        }
        long never = together.get(together.size() - 1), sum = 0;
        for (long pairs : together) sum += pairs - never;
        return new long[] {sum, never};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] lamp = new int[n];
        for (int s = 0; s < n; s++) lamp[s] = in.nextInt();
        int[][] go = new int[n][m];
        for (int s = 0; s < n; s++) for (int j = 0; j < m; j++) go[s][j] = in.nextInt() - 1;
        long[] answer = tellApart(n, m, lamp, go);
        System.out.println(answer[0] + " " + answer[1]);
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
