import java.io.*;
import java.util.*;

public class Main {
    static int[] a, b;
    static long[] w;
    static long pay(int i, int slot) {
        return slot == b[i] && a[i] != b[i] ? w[i] : 0;
    }
    // Teacher i may take slot a[i] for free or b[i] for w[i]. Return the smallest total, or -1.
    static long cheapestDuty(int m) {
        int n = a.length;
        int[] head = new int[m + 1], next = new int[2 * n], card = new int[2 * n];
        Arrays.fill(head, -1);
        int size = 0;
        for (int i = 0; i < n; i++) {
            card[size] = i; next[size] = head[a[i]]; head[a[i]] = size++;
            if (b[i] != a[i]) { card[size] = i; next[size] = head[b[i]]; head[b[i]] = size++; }
        }
        boolean[] seen = new boolean[m + 1], used = new boolean[n];
        long[] cost = new long[m + 1];
        int[] order = new int[m + 1], up = new int[m + 1], via = new int[m + 1];
        long total = 0;
        for (int first = 1; first <= m; first++) {
            if (seen[first]) continue;
            seen[first] = true;
            order[0] = first;
            int count = 1, extra = -1;
            long start = 0;
            for (int at = 0; at < count; at++) {
                int slot = order[at];
                for (int e = head[slot]; e >= 0; e = next[e]) {
                    int i = card[e];
                    if (used[i]) continue;
                    used[i] = true;
                    int other = a[i] + b[i] - slot;
                    if (!seen[other]) {
                        seen[other] = true;
                        order[count++] = other;
                        up[other] = slot;
                        via[other] = i;
                        start += pay(i, other);
                    } else if (extra < 0) extra = i;
                    else return -1;
                }
            }
            cost[first] = start;
            for (int k = 1; k < count; k++) {
                int down = order[k], i = via[down];
                cost[down] = cost[up[down]] - pay(i, down) + pay(i, up[down]);  // viz: move
            }
            if (extra < 0) {
                long best = cost[first];
                for (int k = 0; k < count; k++) best = Math.min(best, cost[order[k]]);
                total += best;
            } else {
                int x = a[extra], y = b[extra];
                total += Math.min(cost[x] + pay(extra, x), cost[y] + pay(extra, y));
            }
        }
        return total;
    }
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        a = new int[n];
        b = new int[n];
        w = new long[n];
        for (int i = 0; i < n; i++) { a[i] = in.nextInt(); b[i] = in.nextInt(); w[i] = in.nextLong(); }
        System.out.println(cheapestDuty(m));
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
