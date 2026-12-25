import java.io.*;
import java.util.*;

public class Main {
    static int[] up, jump, depth, root;
    static int[] lead, size, top, first, joined;  // groups of forest tracks; the track above v is called v

    static void hang(int n, List<List<Integer>> near) {
        up = new int[n + 1];
        jump = new int[n + 1];
        depth = new int[n + 1];
        root = new int[n + 1];
        int[] order = new int[n];
        for (int start = 1; start <= n; start++) {
            if (root[start] != 0) continue;
            root[start] = up[start] = jump[start] = start;
            int seen = 1;
            order[0] = start;
            for (int i = 0; i < seen; i++) {
                int v = order[i], j = jump[v];
                int far = depth[v] - depth[j] == depth[j] - depth[jump[j]] ? jump[j] : v;
                for (int x : near.get(v)) {
                    if (x == up[v]) continue;
                    up[x] = v;
                    jump[x] = far;
                    depth[x] = depth[v] + 1;
                    root[x] = start;
                    order[seen++] = x;
                }
            }
        }
    }

    static int climb(int a, int goal) {
        while (depth[a] > goal) a = depth[jump[a]] >= goal ? jump[a] : up[a];
        return a;
    }

    static int meet(int a, int b) {
        int low = Math.min(depth[a], depth[b]);
        a = climb(a, low);
        b = climb(b, low);
        while (a != b) {
            boolean far = jump[a] != jump[b];
            a = far ? jump[a] : up[a];
            b = far ? jump[b] : up[b];
        }
        return a;
    }

    static int merge(int a, int b, int day) {
        if (size[a] < size[b]) {
            int t = a;
            a = b;
            b = t;
        }
        if (size[a] == 1) first[a] = day;
        if (size[b] == 1) first[b] = day;
        lead[b] = a;
        joined[b] = day;
        size[a] += size[b];
        if (depth[top[b]] < depth[top[a]]) top[a] = top[b];
        return a;
    }

    // tracks and asks hold pairs. Return the answers in the order of asks.
    static int[] firstBackupDays(int n, int[][] tracks, int[][] asks) {
        int m = tracks.length, never = m + 1;
        int[] boss = new int[n + 1];
        List<List<Integer>> near = new ArrayList<>();
        for (int v = 0; v <= n; v++) {
            boss[v] = v;
            near.add(new ArrayList<>());
        }
        boolean[] extra = new boolean[m];
        for (int i = 0; i < m; i++) {
            int a = tracks[i][0], b = tracks[i][1];
            while (boss[a] != a) a = boss[a] = boss[boss[a]];
            while (boss[b] != b) b = boss[b] = boss[boss[b]];
            extra[i] = a == b;
            if (a == b) continue;
            boss[a] = b;
            near.get(tracks[i][0]).add(tracks[i][1]);
            near.get(tracks[i][1]).add(tracks[i][0]);
        }
        hang(n, near);
        lead = new int[n + 1];
        size = new int[n + 1];
        top = up.clone();
        first = new int[n + 1];
        joined = new int[n + 1];
        for (int v = 0; v <= n; v++) {
            lead[v] = v;
            size[v] = 1;
            first[v] = joined[v] = never;
        }
        for (int i = 0; i < m; i++) {
            if (!extra[i]) continue;
            int goal = depth[meet(tracks[i][0], tracks[i][1])], whole = 0;
            for (int s : tracks[i]) {
                while (depth[s] > goal) {
                    int c = s;
                    while (lead[c] != c) c = lead[c];
                    s = top[c];
                    if (whole != c) whole = whole != 0 ? merge(whole, c, i + 1) : c;  // viz: tie
                }
            }
        }
        int[] answer = new int[asks.length];
        for (int i = 0; i < asks.length; i++) {
            int a = asks[i][0], b = asks[i][1];
            answer[i] = -1;
            if (root[a] != root[b]) continue;
            int p = meet(a, b);
            int x = a != p ? a : climb(b, depth[p] + 1);
            int y = b != p ? b : climb(a, depth[p] + 1);
            int day = x == y ? first[x] : 0;
            while (x != y && day < never) {
                if (joined[x] > joined[y]) {
                    int t = x;
                    x = y;
                    y = t;
                }
                day = joined[x];
                x = lead[x];
            }
            if (day < never) answer[i] = day;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] tracks = new int[m][2], asks = new int[q][2];
        for (int[][] part : new int[][][] {tracks, asks}) {
            for (int[] pair : part) {
                pair[0] = in.nextInt();
                pair[1] = in.nextInt();
            }
        }
        StringBuilder text = new StringBuilder();
        for (int day : firstBackupDays(n, tracks, asks)) text.append(day).append('\n');
        System.out.print(text);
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
