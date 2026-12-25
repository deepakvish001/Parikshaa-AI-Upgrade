import java.io.*;
import java.util.*;

public class Main {
    // Return the number of moves and add lines {p, q, h} to plan, or -1 if e cannot be reached from c.
    static long carryPlanks(int[] c, int[] e, List<int[]> plan) {
        int total = 0, wanted = 0;
        for (int v : c) total += v;
        for (int v : e) wanted += v;
        if (total != wanted) return -1;
        int[] have = new int[total];
        int[] want = new int[total];
        for (int i = 0, a = 0, b = 0; i < c.length; i++) {
            for (int k = 0; k < c[i]; k++) have[a++] = i + 1;
            for (int k = 0; k < e[i]; k++) want[b++] = i + 1;
        }
        long running = 0;
        for (int i = 0; i < total; i++) {
            running += want[i] - have[i];  // viz: sum
            if (running < 0) return -1;
        }
        if (running != 0) return -1;
        int[] at = new int[total];
        int[] left = new int[total];
        int head = 0, tail = 0;
        long moves = 0;
        for (int i = 0; i < total; i++) {
            int pos = have[i], goal = want[i];
            if (goal > pos) {
                at[tail] = pos;
                left[tail++] = goal - pos;
            }
            int need = pos - goal;
            while (need > 0) {
                int h = Math.min(need, left[head]);
                plan.add(new int[] {at[head], pos, h});  // viz: pair
                moves += h;
                pos -= h;
                need -= h;
                at[head] += h;
                left[head] -= h;
                if (left[head] == 0) head++;
            }
        }
        return moves;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int cases = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (cases-- > 0) {
            int n = in.nextInt();
            int[] c = new int[n];
            int[] e = new int[n];
            for (int i = 0; i < n; i++) c[i] = in.nextInt();
            for (int i = 0; i < n; i++) e[i] = in.nextInt();
            List<int[]> plan = new ArrayList<>();
            long moves = carryPlanks(c, e, plan);
            if (moves < 0) {
                out.append("-1\n");
                continue;
            }
            out.append(moves).append(' ').append(plan.size()).append('\n');
            for (int[] s : plan) out.append(s[0]).append(' ').append(s[1]).append(' ').append(s[2]).append('\n');
        }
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
