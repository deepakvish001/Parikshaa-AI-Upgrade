import java.io.*;
import java.util.*;

public class Main {
    // Road i joins roads[i][0] and roads[i][1] with rule roads[i][2]. Return {how many k, closest k}, or {0, 0}.
    static int[] bluePoles(int n, int[][] roads, int h) {
        int m = roads.length;
        int[] head = new int[n + 1], next = new int[2 * m], to = new int[2 * m];
        Arrays.fill(head, -1);
        for (int i = 0; i < m; i++) {
            int u = roads[i][0], v = roads[i][1];
            to[2 * i] = v; next[2 * i] = head[u]; head[u] = 2 * i;
            to[2 * i + 1] = u; next[2 * i + 1] = head[v]; head[v] = 2 * i + 1;
        }
        int[] colour = new int[n + 1], many = new int[n + 1], group = new int[n];
        Arrays.fill(colour, -1);
        int base = 0;
        for (int start = 1; start <= n; start++) {
            if (colour[start] >= 0) continue;
            colour[start] = 0;
            group[0] = start;
            int size = 1, ones = 0;
            for (int i = 0; i < size; i++) {
                int u = group[i];
                ones += colour[u];
                for (int e = head[u]; e >= 0; e = next[e]) {
                    int v = to[e], want = colour[u] ^ roads[e >> 1][2];
                    if (colour[v] < 0) {
                        colour[v] = want;
                        group[size++] = v;
                    } else if (colour[v] != want) {
                        return new int[] {0, 0};
                    }
                }
            }
            base += Math.min(ones, size - ones);
            many[Math.abs(size - 2 * ones)]++;
        }
        long[] reach = new long[(n >> 6) + 1];
        reach[0] = 1;
        for (int d = 1; d <= n; d++) {
            int left = many[d];  // viz: size
            if (left > 2) {
                int pairs = (left - 1) / 2;
                many[2 * d] += pairs;
                left -= 2 * pairs;
            }
            while (left-- > 0) orShift(reach, d);
        }
        int kinds = 0, best = -1;
        for (int k = base; k <= n; k++) {
            int s = k - base;
            if ((reach[s >> 6] >>> (s & 63) & 1) == 0) continue;
            kinds++;
            if (best < 0 || Math.abs(k - h) <= Math.abs(best - h)) best = k;
        }
        return new int[] {kinds, best};
    }

    static void orShift(long[] a, int d) {
        int w = d >> 6, b = d & 63;
        for (int i = a.length - 1; i >= w; i--) {
            long x = a[i - w] << b;
            if (b > 0 && i > w) x |= a[i - w - 1] >>> (64 - b);
            a[i] |= x;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), h = in.nextInt();
        int[][] roads = new int[m][3];
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < 3; j++) roads[i][j] = in.nextInt();
        }
        int[] answer = bluePoles(n, roads, h);
        System.out.println(answer[0] == 0 ? "-1" : answer[0] + " " + answer[1]);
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
