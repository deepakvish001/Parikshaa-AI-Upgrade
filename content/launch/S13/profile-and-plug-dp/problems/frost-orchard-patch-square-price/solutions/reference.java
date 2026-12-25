import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;
    static int after, groups, fresh;
    static int[] to = new int[8];

    // Fills after (the new border, 3 bits a tree), to (new numbers of old groups, -1: it left) and fresh.
    static void makeMove(int border, int c, int j, boolean alive) {
        int[] raw = new int[8];
        int top = 0;
        for (int t = 0; t < c; t++) {
            raw[t] = border >> (3 * t) & 7;
            top = Math.max(top, raw[t]);
        }
        top++;
        int up = raw[j], left = j > 0 ? raw[j - 1] : 0;
        raw[j] = 0;
        int[] same = new int[8];
        for (int g = 0; g <= top; g++) same[g] = g;
        if (alive) {
            if (up > 0) same[up] = top;
            if (left > 0) same[left] = top;
            raw[j] = top;
        }
        int[] name = new int[8];
        Arrays.fill(name, -1);
        name[0] = 0;
        int used = 1;
        after = 0;
        for (int t = 0; t < c; t++) {
            int g = same[raw[t]];
            if (name[g] < 0) name[g] = used++;
            after |= name[g] << (3 * t);
        }
        groups = top;
        for (int g = 0; g < top; g++) to[g] = name[same[g]];
        fresh = alive ? name[top] : 0;
    }

    // Return the expected money modulo 998244353.
    static int expectedIncome(int r, int c, int[][] crates, int[][] survive) {
        long inverse = 1;
        long base = 100;
        for (long e = MOD - 2; e > 0; e /= 2) {
            if (e % 2 == 1) inverse = inverse * base % MOD;
            base = base * base % MOD;
        }
        // table[a][b] = expected product of the crates of groups a and b; group 0 stands for the number 1
        HashMap<Integer, long[][]> layer = new HashMap<>();
        long[][] first = new long[6][6];
        first[0][0] = 1;
        layer.put(0, first);
        long answer = 0, scale = 1;
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) {
                long w = crates[i][j], gone = 0;
                HashMap<Integer, long[][]> following = new HashMap<>();
                for (Map.Entry<Integer, long[][]> entry : layer.entrySet()) {
                    long[][] old = entry.getValue();
                    for (int alive = 0; alive < 2; alive++) {
                        long chance = alive == 1 ? survive[i][j] : 100 - survive[i][j];
                        if (chance == 0) continue;
                        makeMove(entry.getKey(), c, j, alive == 1);
                        long[][] now = following.get(after);
                        if (now == null) {
                            now = new long[6][6];
                            following.put(after, now);
                        }
                        for (int a = 0; a < groups; a++) {
                            int x = to[a];
                            if (x < 0) {
                                gone = (gone + chance * old[a][a]) % MOD;
                                continue;
                            }
                            for (int b = 0; b < groups; b++) {
                                int y = to[b];
                                if (y >= 0) now[x][y] = (now[x][y] + chance * old[a][b]) % MOD;
                            }
                        }
                        if (alive == 1) {
                            int f = fresh;
                            for (int b = 0; b < groups; b++) {
                                int y = to[b];
                                long extra = chance * w * old[0][b] % MOD;
                                now[f][y] = (now[f][y] + extra) % MOD;
                                now[y][f] = (now[y][f] + extra) % MOD;
                            }
                            now[f][f] = (now[f][f] + chance * w * w % MOD * old[0][0]) % MOD;
                        }
                    }
                }
                scale = scale * inverse % MOD;
                answer = (answer + gone * scale) % MOD;
                layer = following;  // viz: tree
            }
        }
        for (long[][] t : layer.values())
            for (int a = 1; a < 6; a++) answer = (answer + t[a][a] * scale) % MOD;
        return (int) answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt();
        int[][] crates = new int[r][c], survive = new int[r][c];
        for (int[] row : crates)
            for (int j = 0; j < c; j++) row[j] = in.nextInt();
        for (int[] row : survive)
            for (int j = 0; j < c; j++) row[j] = in.nextInt();
        System.out.println(expectedIncome(r, c, crates, survive));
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
