import java.io.*;
import java.util.*;

public class Main {
    static int[] left, right, best, lazy;

    static void fill(int node, int len, int isFree) {
        left[node] = right[node] = best[node] = isFree == 1 ? len : 0;
        lazy[node] = isFree;
    }

    static void push(int node, int lo, int mid, int hi) {
        if (lazy[node] < 0) return;
        fill(2 * node, mid - lo + 1, lazy[node]);
        fill(2 * node + 1, hi - mid, lazy[node]);
        lazy[node] = -1;
    }

    static void paint(int node, int lo, int hi, int a, int b, int isFree) {
        if (a <= lo && hi <= b) {
            fill(node, hi - lo + 1, isFree);
            return;
        }
        int mid = (lo + hi) / 2;
        push(node, lo, mid, hi);
        int x = 2 * node, y = x + 1;
        if (a <= mid) paint(x, lo, mid, a, b, isFree);
        if (b > mid) paint(y, mid + 1, hi, a, b, isFree);
        left[node] = left[x] < mid - lo + 1 ? left[x] : left[x] + left[y];
        right[node] = right[y] < hi - mid ? right[y] : right[y] + right[x];
        best[node] = Math.max(Math.max(best[x], best[y]), right[x] + left[y]);
    }

    static int first(int node, int lo, int hi, int k) {
        if (lo == hi) return lo;
        int mid = (lo + hi) / 2;
        push(node, lo, mid, hi);
        if (best[2 * node] >= k) return first(2 * node, lo, mid, k);
        if (right[2 * node] + left[2 * node + 1] >= k) return mid - right[2 * node] + 1;
        return first(2 * node + 1, mid + 1, hi, k);
    }

    // ops[i] = {0, 0, k} for a booking or {1, x, k} for a release. Return the booking answers.
    static List<Integer> seatDesk(int n, int[][] ops) {
        left = new int[4 * n];
        right = new int[4 * n];
        best = new int[4 * n];
        lazy = new int[4 * n];
        fill(1, n, 1);
        List<Integer> out = new ArrayList<>();
        for (int[] op : ops) {
            int k = op[2];
            if (op[0] == 0) {
                int seat = best[1] >= k ? first(1, 1, n, k) : 0;
                if (seat > 0) paint(1, 1, n, seat, seat + k - 1, 0);
                out.add(seat);
            } else {
                paint(1, 1, n, op[1], op[1] + k - 1, 1);
            }  // viz: request
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] ops = new int[q][3];
        for (int[] op : ops) {
            if (in.next().equals("L")) {
                op[0] = 1;
                op[1] = in.nextInt();
            }
            op[2] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int v : seatDesk(n, ops)) sb.append(v).append(' ');
        System.out.println(sb.toString().trim());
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
