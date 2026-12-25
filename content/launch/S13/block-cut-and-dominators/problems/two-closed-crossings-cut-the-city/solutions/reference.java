import java.io.*;
import java.util.*;

public class Main {
    // crossing v is split: enter 2v, leave 2v + 1; arc e and its back arc e ^ 1
    static final int MANY = 9;
    static int start, goal, arcs;
    static int[] head, link, to, room, used, fresh;
    static int found;  // how many entries of fresh are new
    static boolean[] seen;

    static void arc(int a, int b, int c) {
        for (int half = 0; half < 2; half++) {
            to[arcs] = half == 0 ? b : a;
            room[arcs] = half == 0 ? c : 0;
            int from = half == 0 ? a : b;
            link[arcs] = head[from];
            head[from] = arcs++;
        }
    }

    static boolean addRoute() {
        int[] came = new int[goal + 1], todo = new int[goal + 1];
        Arrays.fill(came, -1);
        came[start] = 0;
        todo[0] = start;
        int size = 1;
        for (int i = 0; i < size; i++) {
            for (int e = head[todo[i]]; e >= 0; e = link[e]) {
                if (room[e] == 0 || came[to[e]] >= 0) continue;
                came[to[e]] = e;
                todo[size++] = to[e];
            }
        }
        if (came[goal] < 0) return false;
        for (int a = goal; a != start; a = to[came[a] ^ 1]) {
            room[came[a]]--;
            room[came[a] ^ 1]++;
        }
        return true;
    }

    // one route of the flow, without the depot, the airport and unbreakable crossings
    static List<Integer> followRoute() {
        List<Integer> line = new ArrayList<>();
        for (int a = start; a != goal;) {
            int e = head[a];
            while (e % 2 != 0 || used[e + 1] == 0) e = link[e];
            used[e + 1]--;
            if (a % 2 == 0 && room[e] == 0) line.add(a / 2);
            a = to[e];
        }
        return line;
    }

    // adds to fresh everything new that can be reached from a in the network that is left
    static void spread(int a) {
        if (seen[a]) return;
        seen[a] = true;
        int i = found;
        fresh[found++] = a;
        for (; i < found; i++) {
            for (int e = head[fresh[i]]; e >= 0; e = link[e]) {
                if (room[e] == 0 || seen[to[e]]) continue;
                seen[to[e]] = true;
                fresh[found++] = to[e];
            }
        }
    }

    // road i goes from u[i] to v[i]. Return the number of pairs.
    static long closingPairs(int n, int[] u, int[] v) {
        int m = u.length;
        start = 2;
        goal = 2 * n + 1;
        arcs = 0;
        head = new int[goal + 1];
        Arrays.fill(head, -1);
        link = new int[2 * (n + m)];
        to = new int[2 * (n + m)];
        room = new int[2 * (n + m)];
        for (int x = 1; x <= n; x++) arc(2 * x, 2 * x + 1, x == 1 || x == n ? MANY : 1);  // arc number 2x - 2
        for (int i = 0; i < m; i++) arc(2 * u[i] + 1, 2 * v[i], MANY);
        addRoute();
        used = room.clone();
        seen = new boolean[goal + 1];
        fresh = new int[goal + 1];
        found = 0;
        spread(start);
        long alone = 0;
        for (int x : followRoute()) {
            if (seen[2 * x + 1]) continue;
            alone++;  // nothing goes around x
            room[2 * x - 2] = MANY;
            spread(2 * x + 1);
        }
        long total = alone * (n - 2 - alone) + alone * (alone - 1) / 2;
        addRoute();
        if (addRoute()) return total;
        used = room.clone();
        List<List<Integer>> lines = new ArrayList<>();
        int[] side = new int[n + 1], place = new int[n + 1];
        Arrays.fill(side, -1);
        for (int s = 0; s < 2; s++) {
            lines.add(followRoute());
            int i = 0;
            for (int x : lines.get(s)) {
                side[x] = s;
                place[x] = ++i;
            }
        }
        int p = lines.get(0).size(), q = lines.get(1).size(), high = 0;
        int[][][] limits = {new int[p][], new int[q][]};
        for (int k = 0; k < 2; k++) {
            seen = new boolean[goal + 1];
            found = 0;
            spread(start);
            int[] deep = {0, 0};
            int i = 0;
            for (int x : lines.get(k)) {
                spread(2 * x);
                for (int j = 0; j < found; j++) {
                    int a = fresh[j];
                    if (a == goal) deep[0] = deep[1] = n;
                    else if (a % 2 == 0 && side[a / 2] >= 0) deep[side[a / 2]] = Math.max(deep[side[a / 2]], place[a / 2]);
                }
                found = 0;
                limits[k][i++] = deep.clone();  // viz: reach
            }
        }
        int[] good = new int[q + 1];  // good[j]: how many of the first j places of Q can be cut
        for (int j = 1; j <= q; j++) good[j] = good[j - 1] + (limits[1][j - 1][1] <= j ? 1 : 0);
        for (int i = 1; i <= p; i++) {
            while (high < q && limits[1][high][0] <= i) high++;
            int low = Math.max(limits[0][i - 1][1], 1);  // viz: pick
            if (limits[0][i - 1][0] <= i && low <= high) total += good[high] - good[low - 1];
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        System.out.println(closingPairs(n, u, v));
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
