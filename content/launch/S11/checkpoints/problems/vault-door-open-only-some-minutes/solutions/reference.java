import java.io.*;
import java.util.*;

public class Main {
    static int commonDivisor(int a, int b) {
        while (b != 0) {
            int c = a % b;
            a = b;
            b = c;
        }
        return Math.abs(a);
    }
    // passages[i] = {u, v}. questions[i] = {t, p, r}. Return a string of '0' and '1'.
    static String canArrive(int n, int[][] passages, int[][] questions) {
        int[] head = new int[n + 1], next = new int[passages.length], to = new int[passages.length];
        java.util.Arrays.fill(head, -1);
        for (int i = 0; i < passages.length; i++) {
            to[i] = passages[i][1];
            next[i] = head[passages[i][0]];
            head[passages[i][0]] = i;
        }
        int[] depth = new int[n + 1], order = new int[n];
        java.util.Arrays.fill(depth, -1);
        depth[1] = 0;
        order[0] = 1;
        int size = 1, g = 0;
        for (int at = 0; at < size; at++) {
            int u = order[at];
            for (int e = head[u]; e >= 0; e = next[e]) {
                int v = to[e];
                if (depth[v] < 0) {
                    depth[v] = depth[u] + 1;
                    order[size++] = v;
                } else {
                    g = commonDivisor(g, depth[u] + 1 - depth[v]);  // viz: loop
                }
            }
        }
        StringBuilder answer = new StringBuilder();
        for (int[] a : questions) {
            int common = commonDivisor(g, a[1]);
            answer.append((a[2] - depth[a[0]]) % common == 0 ? '1' : '0');  // viz: ask
        }
        return answer.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] passages = new int[m][2], questions = new int[q][3];
        for (int[] e : passages) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
        }
        for (int[] a : questions) for (int i = 0; i < 3; i++) a[i] = in.nextInt();
        System.out.println(canArrive(n, passages, questions));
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
