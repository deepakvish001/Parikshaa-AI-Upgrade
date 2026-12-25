import java.io.*;
import java.util.*;

public class Main {
    static int gcd(int a, int b) {
        while (b != 0) {
            int t = a % b;
            a = b;
            b = t;
        }
        return Math.abs(a);
    }

    static long totalBeat(String s) {
        int n = s.length(), cap = 2 * n + 2;
        int[] step = new int[cap * 26];
        int[] link = new int[cap], len = new int[cap], first = new int[cap], beat = new int[cap];
        java.util.Arrays.fill(first, -1);
        link[0] = -1;
        int last = 0, used = 1;
        for (int place = 0; place < n; place++) {
            int c = s.charAt(place) - 'a';
            int cur = used++;
            len[cur] = len[last] + 1;
            first[cur] = place;
            int p = last;
            while (p >= 0 && step[p * 26 + c] == 0) {
                step[p * 26 + c] = cur;
                p = link[p];
            }
            if (p >= 0) {
                int q = step[p * 26 + c];
                if (len[q] == len[p] + 1) {
                    link[cur] = q;
                } else {
                    int clone = used++;
                    System.arraycopy(step, q * 26, step, clone * 26, 26);
                    link[clone] = link[q];
                    len[clone] = len[p] + 1;
                    while (p >= 0 && step[p * 26 + c] == q) {
                        step[p * 26 + c] = clone;
                        p = link[p];
                    }
                    link[q] = clone;
                    link[cur] = clone;
                }
            }
            last = cur;
        }
        int[] head = new int[n + 1], nxt = new int[used];
        java.util.Arrays.fill(head, -1);
        for (int v = 1; v < used; v++) {
            nxt[v] = head[len[v]];
            head[len[v]] = v;
        }
        long total = 0;
        for (int size = n; size > 0; size--) {
            for (int v = head[size]; v >= 0; v = nxt[v]) {
                int up = link[v];
                total += (long) beat[v] * (len[v] - len[up]);  // viz: state
                if (up != 0) {
                    if (first[up] < 0) {
                        first[up] = first[v];
                        beat[up] = beat[v];
                    } else {
                        beat[up] = gcd(gcd(beat[up], beat[v]), Math.abs(first[up] - first[v]));
                    }
                }
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(totalBeat(in.next()));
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
