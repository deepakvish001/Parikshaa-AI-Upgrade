import java.io.*;
import java.util.*;

public class Main {
    // Return the lines {i, j, s} of a plan, or null if the pattern cannot be made.
    static List<long[]> diyaMoves(int n, int[] a, int[] b) {
        int m = a.length;
        long gap = 0;
        for (int i = 0; i < m; i++) gap += (long) a[i] - b[i];
        if (gap % n != 0) return null;
        long shift = gap / n;
        long[] keyed = new long[m];
        for (int i = 0; i < m; i++) keyed[i] = (long) a[i] * m + i;
        Arrays.sort(keyed);
        int[] order = new int[m];
        for (int i = 0; i < m; i++) order[i] = (int) (keyed[i] % m);
        int[] goal = b.clone();
        Arrays.sort(goal);
        long[] walk = new long[m];
        for (int place = 0; place < m; place++) {
            int diya = order[place];
            long to = place + shift;
            int at = (int) Math.floorMod(to, (long) m);
            long turns = Math.floorDiv(to, (long) m);
            walk[diya] = goal[at] + turns * n - a[diya];  // viz: target
        }
        int[] plus = new int[m];
        int[] minus = new int[m];
        int p = 0, q = 0;
        for (int i : order) {
            if (walk[i] > 0) plus[p++] = i;
            if (walk[i] < 0) minus[q++] = i;
        }
        List<long[]> plan = new ArrayList<>();
        int x = 0, y = 0;
        while (x < p) {
            int i = plus[x], j = minus[y];
            long s = Math.min(walk[i], -walk[j]);
            walk[i] -= s;
            walk[j] += s;
            plan.add(new long[] {i + 1, j + 1, s});  // viz: pair
            if (walk[i] == 0) x++;
            if (walk[j] == 0) y++;
        }
        return plan;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] a = new int[m];
        int[] b = new int[m];
        for (int i = 0; i < m; i++) a[i] = in.nextInt();
        for (int i = 0; i < m; i++) b[i] = in.nextInt();
        List<long[]> plan = diyaMoves(n, a, b);
        if (plan == null) {
            System.out.println(-1);
            return;
        }
        long total = 0;
        for (long[] line : plan) total += line[2];
        StringBuilder out = new StringBuilder();
        out.append(total).append(' ').append(plan.size()).append('\n');
        for (long[] line : plan) out.append(line[0]).append(' ').append(line[1]).append(' ').append(line[2]).append('\n');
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
