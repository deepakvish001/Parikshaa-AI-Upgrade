import java.io.*;
import java.util.*;

public class Main {
    static int[] head, next, to, colour, trail;

    static boolean fix(int start) {
        if (colour[start >> 1] >= 0) return colour[start >> 1] == (start & 1);
        colour[start >> 1] = start & 1;
        trail[0] = start;
        int size = 1;
        for (int i = 0; i < size; i++) {
            for (int e = head[trail[i]]; e >= 0; e = next[e]) {
                int b = to[e];
                if (colour[b >> 1] < 0) {
                    colour[b >> 1] = b & 1;
                    trail[size++] = b;
                } else if (colour[b >> 1] != (b & 1)) {
                    for (int k = 0; k < size; k++) colour[trail[k] >> 1] = -1;
                    return false;
                }
            }
        }
        return true;
    }

    // rules[i] = {u, v}, at least one must come true. Return the string of 1 and 0, or "NO".
    static String grantRequests(int n, int[][] rules, int[] requests) {
        head = new int[2 * n];
        next = new int[2 * rules.length];
        to = new int[2 * rules.length];
        colour = new int[n];
        trail = new int[n];
        java.util.Arrays.fill(head, -1);
        java.util.Arrays.fill(colour, -1);
        int used = 0;
        for (int[] r : rules) {
            int a = 2 * (Math.abs(r[0]) - 1) + (r[0] < 0 ? 1 : 0);
            int b = 2 * (Math.abs(r[1]) - 1) + (r[1] < 0 ? 1 : 0);
            to[used] = b; next[used] = head[a ^ 1]; head[a ^ 1] = used++;
            to[used] = a; next[used] = head[b ^ 1]; head[b ^ 1] = used++;
        }
        StringBuilder out = new StringBuilder();
        for (int w : requests) {
            int lit = 2 * (Math.abs(w) - 1) + (w < 0 ? 1 : 0);
            boolean granted = fix(lit);  // viz: ask
            out.append(granted ? '1' : '0');
            if (!granted && !fix(lit ^ 1)) return "NO";
        }
        for (int i = 0; i < n; i++)
            if (colour[i] < 0 && !fix(2 * i) && !fix(2 * i + 1)) return "NO";
        return out.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] rules = new int[m][2];
        for (int i = 0; i < m; i++) { rules[i][0] = in.nextInt(); rules[i][1] = in.nextInt(); }
        int[] requests = new int[q];
        for (int i = 0; i < q; i++) requests[i] = in.nextInt();
        System.out.println(grantRequests(n, rules, requests));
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
