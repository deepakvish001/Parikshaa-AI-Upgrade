import java.io.*;
import java.util.*;

public class Main {
    static int[] head, after, to, level, turn;
    static long[] room;
    static int links;

    static void half(int u, int v, long size) {
        to[links] = v;
        room[links] = size;
        after[links] = head[u];
        head[u] = links++;
    }

    static void link(int u, int v, long size) {
        half(u, v, size);
        half(v, u, 0);
    }

    static long push(int u, int sink, long limit) {
        if (u == sink) return limit;
        long sent = 0;
        for (; turn[u] >= 0; turn[u] = after[turn[u]]) {
            int e = turn[u], v = to[e];
            if (room[e] == 0 || level[v] != level[u] + 1) continue;
            long got = push(v, sink, Math.min(limit - sent, room[e]));
            room[e] -= got;
            room[e ^ 1] += got;
            sent += got;
            if (sent == limit) return sent;
        }
        return sent;
    }

    static long flow(int source, int sink) {
        long total = 0;
        int[] queue = new int[head.length];
        while (true) {
            Arrays.fill(level, -1);
            level[source] = 0;
            int size = 0;
            queue[size++] = source;
            for (int h = 0; h < size; h++) {
                for (int e = head[queue[h]]; e >= 0; e = after[e]) {
                    if (room[e] > 0 && level[to[e]] < 0) {
                        level[to[e]] = level[queue[h]] + 1;
                        queue[size++] = to[e];
                    }
                }
            }
            if (level[sink] < 0) return total;
            turn = head.clone();
            total += push(source, sink, (long) 1e15);
        }
    }

    // gain[i][d] for square i = row * C + column and depth d = 0..K, with gain[i][0] = 0.
    static long bestDig(int R, int C, int K, int T, long P, long[][] gain) {
        int source = R * C * K, sink = source + 1, most = 2 * R * C * (K + 1 + 4 * 2 * K);
        head = new int[source + 2];
        level = new int[source + 2];
        Arrays.fill(head, -1);
        after = new int[most];
        to = new int[most];
        room = new long[most];
        links = 0;
        long total = 0;
        int[][] side = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};
        for (int i = 0; i < R * C; i++) {
            boolean dark = (i / C + i % C) % 2 == 0;
            long top = 0;
            for (long g : gain[i]) top = Math.max(top, g);
            total += top;  // viz: chain
            for (int d = 0; d <= K; d++) {
                // the node i * K + x - 1 says "depth is at least x", for x = 1..K
                int low = i * K + d - 1;
                if (dark) link(d == 0 ? source : low, d == K ? sink : low + 1, top - gain[i][d]);
                else link(d == K ? source : low + 1, d == 0 ? sink : low, top - gain[i][d]);
            }
            if (!dark) continue;
            for (int[] s : side) {
                int row = i / C + s[0], column = i % C + s[1], j = row * C + column;
                if (row < 0 || row >= R || column < 0 || column >= C) continue;
                for (int x = T + 1 - K; x <= K; x++) {
                    int y = T + 1 - x;  // one unit is paid when depth i >= x and depth j >= y
                    link(x <= 0 ? source : i * K + x - 1, y <= 0 ? sink : j * K + y - 1, P);
                }
            }
        }
        return total - flow(source, sink);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int R = in.nextInt(), C = in.nextInt(), K = in.nextInt(), T = in.nextInt();
        long P = in.nextLong();
        long[][] gain = new long[R * C][K + 1];
        for (long[] g : gain) {
            for (int d = 1; d <= K; d++) g[d] = in.nextLong();
        }
        System.out.println(bestDig(R, C, K, T, P, gain));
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
