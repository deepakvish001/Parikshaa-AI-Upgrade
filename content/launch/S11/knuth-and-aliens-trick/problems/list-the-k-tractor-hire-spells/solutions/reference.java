import java.io.*;
import java.util.*;

public class Main {
    static int[][] makePlan(int n, int lo, int hi, long[] prefix, long fee, int tie) {
        long big = 1 << 17;
        long cost = fee * big + tie;
        long[] best = new long[n + 1], base = new long[n + 1];
        int[] came = new int[n + 1], window = new int[n + 1];
        Arrays.fill(came, -1);
        int head = 0, tail = 0;
        for (int i = 1; i <= n; i++) {
            int j = i - lo;
            if (j >= 0) {
                while (tail > head && base[window[tail - 1]] <= base[j]) tail--;
                window[tail++] = j;
            }
            long score = best[i - 1];
            if (tail > head && window[head] < i - hi) head++;
            if (tail > head) {
                long take = base[window[head]] + prefix[i] * big - cost;
                if (take > score) {
                    score = take;
                    came[i] = window[head];
                }
            }
            best[i] = score;
            base[i] = score - prefix[i] * big;
        }
        int count = 0;
        for (int i = n; i > 0;) {
            if (came[i] < 0) i--;
            else {
                count++;
                i = came[i];
            }
        }
        int[][] spells = new int[count][];
        for (int i = n; i > 0;) {
            if (came[i] < 0) i--;
            else {
                spells[--count] = new int[] {came[i], i};
                i = came[i];
            }
        }
        return spells;
    }

    static int[][] join(int[][] many, int t, int[][] few, int x) {
        int[][] out = new int[t + few.length - x][];
        for (int i = 0; i < t; i++) out[i] = many[i].clone();
        for (int i = x; i < few.length; i++) out[t + i - x] = few[i].clone();
        return out;
    }

    static int[][] splicePlans(int n, int k, int[][] few, int[][] many) {
        int a = few.length, b = many.length, extra = k - a;
        if (extra == 0) return few;
        if (b == k) return many;
        for (int i = 0; i < a; i++) {
            int t = i + extra;
            if (t < b && few[i][0] <= many[t][0] && many[t][1] <= few[i][1]) {
                int[][] out = join(many, t + 1, few, i + 1);
                out[t][1] = few[i][1];
                return out;
            }
        }
        boolean[] busy = new boolean[n + 1];
        int[] doneFew = new int[n + 1], doneMany = new int[n + 1];
        for (int[] s : few) {
            doneFew[s[1]]++;
            for (int d = s[0] + 1; d < s[1]; d++) busy[d] = true;
        }
        for (int[] s : many) {
            doneMany[s[1]]++;
            for (int d = s[0] + 1; d < s[1]; d++) busy[d] = true;
        }
        int x = 0, y = 0;
        for (int v = 0; v <= n; v++) {
            x += doneFew[v];
            y += doneMany[v];
            if (!busy[v] && y - x == extra) return join(many, y, few, x);
        }
        return few;
    }

    // a is indexed from 0. Fill spells[0..k-1] with days from 1 and return the total, or return -1
    // and leave spells empty if k spells do not fit.
    static long hireSpells(int n, int k, int lo, int hi, int[] a, List<int[]> spells) {
        if ((long) k * lo > n) return -1;
        long[] prefix = new long[n + 1];
        for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + a[i];
        long low = -100000000, high = 100000000;
        while (low < high) {
            long mid = Math.floorDiv(low + high, 2L);
            int runs = makePlan(n, lo, hi, prefix, mid, 1).length;  // viz: fee
            if (runs <= k) high = mid;
            else low = mid + 1;
        }
        int[][] chosen = splicePlans(n, k, makePlan(n, lo, hi, prefix, low, 1), makePlan(n, lo, hi, prefix, low, -1));
        long total = 0;
        for (int[] s : chosen) {
            total += prefix[s[1]] - prefix[s[0]];
            spells.add(new int[] {s[0] + 1, s[1]});
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), lo = in.nextInt(), hi = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        List<int[]> spells = new ArrayList<>();
        StringBuilder out = new StringBuilder();
        out.append(hireSpells(n, k, lo, hi, a, spells)).append('\n');
        for (int[] s : spells) out.append(s[0]).append(' ').append(s[1]).append('\n');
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
