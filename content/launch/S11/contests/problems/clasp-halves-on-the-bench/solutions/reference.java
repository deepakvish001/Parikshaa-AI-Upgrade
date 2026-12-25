import java.io.*;
import java.util.*;

public class Main {
    static int[] have;
    static int made, size;

    static void add(int x) {
        if (have[size + x] < have[size - x]) made++;
        have[size + x]++;
    }

    static void drop(int x) {
        have[size + x]--;
        if (have[size + x] < have[size - x]) made--;
    }

    // half[0..n-1]; orders[i] = {l, r}, positions from 1. Return q answers.
    static int[] claspCounts(int n, int[] half, int q, int[][] orders) {
        int width = Math.max(1, (int) (n / Math.sqrt(q)));
        Integer[] order = new Integer[q];
        for (int i = 0; i < q; i++) order[i] = i;
        java.util.Arrays.sort(order, (a, b) -> {
            int x = orders[a][0] / width, y = orders[b][0] / width;
            if (x != y) return Integer.compare(x, y);
            return (x & 1) == 1 ? Integer.compare(orders[b][1], orders[a][1]) : Integer.compare(orders[a][1], orders[b][1]);
        });
        have = new int[2 * n + 1];
        size = n;
        made = 0;
        int[] answers = new int[q];
        int left = 0, right = 0;
        for (int i : order) {
            int l = orders[i][0] - 1, r = orders[i][1];
            while (right < r) add(half[right++]);
            while (left > l) add(half[--left]);
            while (right > r) drop(half[--right]);
            while (left < l) drop(half[left++]);
            answers[i] = made;  // viz: keep
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] half = new int[n];
        for (int i = 0; i < n; i++) half[i] = in.nextInt();
        int[][] orders = new int[q][2];
        for (int i = 0; i < q; i++) {
            orders[i][0] = in.nextInt();
            orders[i][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int a : claspCounts(n, half, q, orders)) out.append(a).append('\n');
        System.out.print(out);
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
