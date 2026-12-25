import java.io.*;
import java.util.*;

public class Main {
    // c has the n colours in order. Return the number of sellable stretches.
    static long countSellable(int n, int[] c) {
        int[] head = new int[n + 1], next = new int[n + 1];
        for (int i = n; i >= 1; i--) {
            next[i] = head[c[i - 1]];
            head[c[i - 1]] = i;
        }
        long bad = 0;
        int[] seen = new int[2 * n + 6];
        int[] firsts = new int[n + 1], lasts = new int[n + 1], sizes = new int[n + 1];
        for (int colour = 1; colour <= n; colour++) {
            int depth = 0;
            for (int p = head[colour]; p != 0; p = next[p]) {
                int first = p, last = p, size = 1;  // viz: take
                while (depth > 0 && lasts[depth - 1] + sizes[depth - 1] + 1 >= first - size) {
                    depth--;
                    first = firsts[depth];
                    size += sizes[depth];
                }
                firsts[depth] = first;
                lasts[depth] = last;
                sizes[depth] = size;
                depth++;
            }
            for (int b = 0; b < depth; b++) {
                int low = Math.max(1, firsts[b] - sizes[b]), high = Math.min(n, lasts[b] + sizes[b]);
                int start = high - low + 2, at = start, top = start, bottom = start;
                long less = 0, other = 0;  // viz: block
                seen[at] = 1;
                for (int i = low; i <= high; i++) {
                    if (c[i - 1] == colour) {
                        long up = less + seen[at];
                        less = other;
                        other = up;
                        at++;
                    } else {
                        long down = other - seen[at - 1];
                        other = less;
                        less = down;
                        at--;
                    }
                    bad += less;
                    seen[at]++;
                    top = Math.max(top, at);
                    bottom = Math.min(bottom, at);
                }
                for (int t = bottom; t <= top; t++) seen[t] = 0;
            }
        }
        return (long) (n / 2) * ((n + 1) / 2) - bad;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        System.out.println(countSellable(n, c));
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
