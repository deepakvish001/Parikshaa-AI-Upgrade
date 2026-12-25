import java.io.*;
import java.util.*;

public class Main {
    static int[] search(int start, int[] head, int[] next, int[] to) {
        int[] d = new int[head.length], queue = new int[head.length];
        Arrays.fill(d, -1);
        d[start] = 0;
        queue[0] = start;
        int tail = 1;
        for (int h = 0; h < tail; h++) {
            int u = queue[h];
            for (int e = head[u]; e >= 0; e = next[e])
                if (d[to[e]] < 0) {
                    d[to[e]] = d[u] + 1;
                    queue[tail++] = to[e];
                }
        }
        return d;
    }

    // door i joins a[i] and b[i]. Return the unavoidable rooms in walking order, or an empty array.
    static int[] mustPass(int n, int[] a, int[] b) {
        int m = a.length;
        int[] head = new int[n + 1], next = new int[2 * m], to = new int[2 * m];
        Arrays.fill(head, -1);
        for (int i = 0; i < m; i++) {
            to[2 * i] = b[i]; next[2 * i] = head[a[i]]; head[a[i]] = 2 * i;
            to[2 * i + 1] = a[i]; next[2 * i + 1] = head[b[i]]; head[b[i]] = 2 * i + 1;
        }
        int[] one = search(1, head, next, to), last = search(n, head, next, to);
        int total = one[n];
        if (total < 0) return new int[0];
        int[] cnt = new int[total + 1], room = new int[total + 1];
        for (int u = 1; u <= n; u++) {
            if (one[u] >= 0 && one[u] + last[u] == total) {
                cnt[one[u]]++;  // viz: on
                room[one[u]] = u;
            }
        }
        int size = 0;
        for (int i = 0; i <= total; i++)
            if (cnt[i] == 1) room[size++] = room[i];
        return Arrays.copyOf(room, size);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[m], b = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        int[] rooms = mustPass(n, a, b);
        if (rooms.length == 0) {
            System.out.println(-1);
        } else {
            StringBuilder out = new StringBuilder();
            for (int i = 0; i < rooms.length; i++) out.append(i > 0 ? " " : "").append(rooms[i]);
            System.out.println(rooms.length);
            System.out.println(out);
        }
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
