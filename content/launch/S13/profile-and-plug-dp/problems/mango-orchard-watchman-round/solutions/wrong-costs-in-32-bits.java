import java.io.*;
import java.util.*;

public class Main {
    static final int P = 1000000007;
    // One table of borders: open addressing with the list of the used places.
    static class Table {
        static final int SIZE = 1 << 15;
        int[] key = new int[SIZE], ways = new int[SIZE], used = new int[SIZE];
        int[] cost = new int[SIZE];
        int size = 0;

        Table() {
            Arrays.fill(key, -1);
        }

        void clear() {
            for (int t = 0; t < size; t++) key[used[t]] = -1;
            size = 0;
        }

        void add(int k, long total, int plans) {
            int at = (k * 0x9E3779B9) >>> 17;
            while (key[at] != -1 && key[at] != k) at = (at + 1) & (SIZE - 1);
            if (key[at] == -1) {
                key[at] = k;
                cost[at] = (int) total;
                ways[at] = plans;
                used[size++] = at;
            } else if (total < cost[at]) {
                cost[at] = (int) total;
                ways[at] = plans;
            } else if (total == cost[at]) {
                ways[at] = (int) (((long) ways[at] + plans) % P);
            }
        }
    }

    // Return {cost, plans}, or {-1, 0} when no round exists.
    static long[] watchmanRound(int r, int c, String[] field, long[][] across, long[][] down) {
        int huts = 0, lastHut = 0;
        for (int i = 0; i < r * c; i++) {
            if (field[i / c].charAt(i % c) == '*') {
                huts++;
                lastHut = i;
            }
        }
        if (huts == 1) return new long[] {0, 1};
        // A border has c + 1 cut lanes of 4 bits: below each column, and to the right of the last crossing.
        // Code of a cut lane: 0 = not used, else 2 * group + (walks - 1), groups are 1, 2, ...
        long best = -1, plans = 0;
        Table cur = new Table(), nxt = new Table();
        cur.add(0, 0, 1);
        int[] rest = new int[c + 1], b = new int[c + 1];
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) {
                nxt.clear();
                boolean water = field[i].charAt(j) == '#', hut = field[i].charAt(j) == '*';
                int maxDown = !water && i + 1 < r && field[i + 1].charAt(j) != '#' ? 2 : 0;
                int maxRight = !water && j + 1 < c && field[i].charAt(j + 1) != '#' ? 2 : 0;
                for (int u = 0; u < cur.size; u++) {
                    int at = cur.used[u];
                    int border = cur.key[at];
                    for (int t = 0; t <= c; t++) rest[t] = border >> (4 * t) & 15;
                    int up = rest[j], left = rest[c];
                    rest[j] = 0;
                    rest[c] = 0;
                    int came = (up > 0 ? (up & 1) + 1 : 0) + (left > 0 ? (left & 1) + 1 : 0);
                    int group = up > 0 ? up >> 1 : left > 0 ? left >> 1 : 7;
                    if (up > 0 && left > 0) {
                        for (int t = 0; t <= c; t++) {
                            if (rest[t] > 0 && rest[t] >> 1 == left >> 1) rest[t] = group * 2 + (rest[t] & 1);
                        }
                    }
                    boolean more = false, any = false;
                    for (int t = 0; t <= c; t++) {
                        if (rest[t] > 0) any = true;
                        if (rest[t] >> 1 == group) more = true;
                    }
                    for (int below = 0; below <= maxDown; below++) {
                        for (int right = 0; right <= maxRight; right++) {
                            int sum = came + below + right;
                            if (sum % 2 == 1 || (hut && sum == 0)) continue;
                            long total = cur.cost[at];
                            if (below > 0) total += below * down[i][j];
                            if (right > 0) total += right * across[i][j];
                            if (came > 0 && below + right == 0 && !more) {
                                // the group is closed: fine only when nothing else is open
                                if (any || i * c + j < lastHut) continue;
                                if (best < 0 || total < best) {
                                    best = total;
                                    plans = cur.ways[at];
                                } else if (total == best) {
                                    plans = (plans + cur.ways[at]) % P;
                                }
                                continue;
                            }
                            for (int t = 0; t <= c; t++) b[t] = rest[t];
                            if (below > 0) b[j] = group * 2 + below - 1;
                            if (right > 0) b[c] = group * 2 + right - 1;
                            int name = 0, names = 0, to = 0;
                            for (int t = 0; t <= c; t++) {
                                if (b[t] == 0) continue;
                                int g = name >> (4 * (b[t] >> 1)) & 15;
                                if (g == 0) {
                                    g = ++names;
                                    name |= g << (4 * (b[t] >> 1));
                                }
                                to |= (g * 2 + (b[t] & 1)) << (4 * t);
                            }
                            nxt.add(to, total, cur.ways[at]);
                        }
                    }
                }
                Table swap = cur;
                cur = nxt;  // viz: cross
                nxt = swap;
            }
        }
        return new long[] {best, plans};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt();
        String[] field = new String[r];
        for (int i = 0; i < r; i++) field[i] = in.next();
        long[][] across = new long[r][c - 1], down = new long[r - 1][c];
        for (long[] row : across) for (int j = 0; j < c - 1; j++) row[j] = in.nextLong();
        for (long[] row : down) for (int j = 0; j < c; j++) row[j] = in.nextLong();
        long[] answer = watchmanRound(r, c, field, across, down);
        System.out.println(answer[0] < 0 ? "-1" : answer[0] + " " + answer[1]);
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
