import java.io.*;
import java.util.*;

public class Main {
    // A line is {slope, height, tractor}. Fills kept with the lower hull and left with the others.
    static void hullOf(List<long[]> lines, List<long[]> kept, List<long[]> left) {
        lines.sort((p, r) -> p[0] != r[0] ? Long.compare(r[0], p[0]) : Long.compare(p[1], r[1]));
        for (long[] line : lines) {
            if (!kept.isEmpty() && kept.get(kept.size() - 1)[0] == line[0]) {
                left.add(line);
                continue;
            }
            while (kept.size() >= 2) {
                long[] first = kept.get(kept.size() - 2), last = kept.get(kept.size() - 1);
                // both sides are at most 10^18
                if ((line[1] - first[1]) * (first[0] - last[0]) > (last[1] - first[1]) * (first[0] - line[0])) break;
                left.add(last);
                kept.remove(kept.size() - 1);
            }
            kept.add(line);  // viz: push
        }
    }

    static int lowest(List<long[]> hull, long x) {
        int lo = 0, hi = hull.size() - 1;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            long[] p = hull.get(mid), r = hull.get(mid + 1);
            if (r[0] * x + r[1] < p[0] * x + p[1]) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    static long value(long[] line, long x) {
        return line[0] * x + line[1];
    }

    // Returns {best cost, its tractor, second best cost} at x.
    static long[] two(List<long[]> hull, List<long[]> second, long x) {
        int k = lowest(hull, x);
        long other = Long.MAX_VALUE / 4;
        if (k > 0) other = Math.min(other, value(hull.get(k - 1), x));
        if (k + 1 < hull.size()) other = Math.min(other, value(hull.get(k + 1), x));
        if (!second.isEmpty()) other = Math.min(other, value(second.get(lowest(second, x)), x));
        return new long[] {value(hull.get(k), x), hull.get(k)[2], other};
    }

    // Return the q smallest totals.
    static long[] twoFields(int n, int q, long[] fee, long[] rate, long[] a, long[] b) {
        List<long[]> lines = new ArrayList<>(), hull = new ArrayList<>(), rest = new ArrayList<>();
        List<long[]> second = new ArrayList<>(), dropped = new ArrayList<>();
        for (int i = 0; i < n; i++) lines.add(new long[] {rate[i], fee[i], i});
        hullOf(lines, hull, rest);
        hullOf(rest, second, dropped);
        long[] out = new long[q];
        for (int i = 0; i < q; i++) {
            long[] p = two(hull, second, a[i]), r = two(hull, second, b[i]);
            long total = p[0] + r[0];
            if (p[1] == r[1]) total = Math.min(p[0] + r[2], p[2] + r[0]);
            out[i] = total;  // viz: farmer
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] fee = new long[n], rate = new long[n], a = new long[q], b = new long[q];
        for (int i = 0; i < n; i++) {
            fee[i] = in.nextLong();
            rate[i] = in.nextLong();
        }
        for (int i = 0; i < q; i++) {
            a[i] = in.nextLong();
            b[i] = in.nextLong();
        }
        StringBuilder text = new StringBuilder();
        for (long answer : twoFields(n, q, fee, rate, a, b)) text.append(answer).append('\n');
        System.out.print(text);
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
