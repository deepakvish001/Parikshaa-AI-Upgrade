import java.io.*;
import java.util.*;

public class Main {
    // types[i] is the type of vehicle i + 1; a plan is {l, r, k}. Return {cap, vehicles through} for each plan.
    static int[][] fairCaps(int n, int[] types, int[][] plans) {
        final int STEP = 200;
        int q = plans.length;
        int width = Math.max(1, (int) (1.5 * n / Math.sqrt(q)));
        long[] order = new long[q];
        for (int x = 0; x < q; x++) {
            int block = plans[x][0] / width;
            int r = block % 2 == 1 ? n - plans[x][1] : plans[x][1];
            order[x] = ((long) block * (n + 1) + r) * q + x;
        }
        Arrays.sort(order);
        int[] amount = new int[n + 1], level = new int[n + STEP + 2], part = new int[n / STEP + 2];
        int[][] answers = new int[q][];
        int left = 1, right = 0;
        for (long code : order) {
            int x = (int) (code % q);
            int l = plans[x][0], r = plans[x][1], k = plans[x][2];
            while (left > l) {
                int f = ++amount[types[--left - 1]];
                level[f]++;
                part[f / STEP]++;
            }
            while (right < r) {
                int f = ++amount[types[right++]];
                level[f]++;
                part[f / STEP]++;
            }
            while (left < l) {
                int f = amount[types[left++ - 1]]--;
                level[f]--;
                part[f / STEP]--;
            }
            while (right > r) {
                int f = amount[types[--right]]--;
                level[f]--;
                part[f / STEP]--;
            }
            int room = k, b = 0;
            while (part[b] > 0 && part[b] <= room) room -= part[b++];
            int cap = Math.max(b * STEP - 1, 0);
            while (level[cap + 1] > 0 && level[cap + 1] <= room) {
                room -= level[cap + 1];
                cap++;  // viz: raise
            }
            while (cap > 0 && level[cap] == 0) cap--;
            answers[x] = new int[] {cap, k - room};
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] types = new int[n];
        for (int i = 0; i < n; i++) types[i] = in.nextInt();
        int[][] plans = new int[q][3];
        for (int[] p : plans) {
            for (int j = 0; j < 3; j++) p[j] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int[] a : fairCaps(n, types, plans)) out.append(a[0]).append(' ').append(a[1]).append('\n');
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
