import java.io.*;
import java.util.*;

public class Main {
    static int[] up, turn, count, log;
    static long[] here, there;
    static int logged;

    static long join(int a, int b, long total) {
        int t = 1;
        while (up[a] != a) {
            t ^= turn[a];
            a = up[a];
        }
        while (up[b] != b) {
            t ^= turn[b];
            b = up[b];
        }
        if (a == b) return t == 1 ? -1 : total;
        if (count[a] < count[b]) {
            int c = a;
            a = b;
            b = c;
        }
        total -= Math.min(here[a], there[a]) + Math.min(here[b], there[b]);
        up[b] = a;
        turn[b] = t;
        count[a] += count[b];
        here[a] += t == 1 ? there[b] : here[b];
        there[a] += t == 1 ? here[b] : there[b];
        log[logged++] = b;
        return total + Math.min(here[a], there[a]);
    }

    static void takeBack() {
        while (logged > 0) {
            int b = log[--logged], a = up[b];
            count[a] -= count[b];
            here[a] -= turn[b] == 1 ? there[b] : here[b];
            there[a] -= turn[b] == 1 ? here[b] : there[b];
            up[b] = b;
            turn[b] = 0;
        }
    }

    // pay[c] belongs to crossing c, roads[i] is road i (index 0 of both is not used); a visit is {l, r}.
    static long[] guardCosts(int n, long[] pay, int[][] roads, int[][] visits) {
        int m = roads.length - 1, q = visits.length;
        int size = Math.max(1, (int) (m / Math.sqrt(1.4 * q)));
        List<List<Integer>> groups = new ArrayList<>();
        for (int g = 0; g <= m / size; g++) groups.add(new ArrayList<>());
        for (int x = 0; x < q; x++) groups.get(visits[x][0] / size).add(x);
        long[] answers = new long[q];
        Arrays.fill(answers, -1);
        log = new int[n + 1];
        for (int g = 0; g < groups.size(); g++) {
            List<Integer> group = groups.get(g);
            if (group.isEmpty()) continue;
            group.sort((x, y) -> visits[x][1] - visits[y][1]);
            int end = (g + 1) * size, done = end - 1;
            up = new int[n + 1];
            for (int i = 0; i <= n; i++) up[i] = i;
            turn = new int[n + 1];
            count = new int[n + 1];
            Arrays.fill(count, 1);
            here = pay.clone();
            there = new long[n + 1];
            long total = 0;
            for (int x : group) {
                int l = visits[x][0], r = visits[x][1];
                while (done < r && total >= 0) {
                    done++;
                    logged = 0;
                    total = join(roads[done][0], roads[done][1], total);  // viz: right
                }
                if (total < 0) break;
                logged = 0;
                long cost = total;
                for (int i = l; i < end && i <= r && cost >= 0; i++) {
                    cost = join(roads[i][0], roads[i][1], cost);  // viz: left
                }
                answers[x] = cost;
                takeBack();
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        long[] pay = new long[n + 1];
        for (int i = 1; i <= n; i++) pay[i] = in.nextLong();
        int[][] roads = new int[m + 1][2], visits = new int[q][2];
        for (int i = 1; i <= m; i++) {
            roads[i][0] = in.nextInt();
            roads[i][1] = in.nextInt();
        }
        for (int[] v : visits) {
            v[0] = in.nextInt();
            v[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long cost : guardCosts(n, pay, roads, visits)) out.append(cost).append('\n');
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
