import java.io.*;
import java.util.*;

public class Main {
    static long upDiv(long a, long b) {
        return -Math.floorDiv(-a, b);
    }

    // Sum of floor((a * i + b) / m) for i = 0 .. n - 1.
    static long floorSum(long n, long m, long a, long b) {
        long total = 0;
        while (true) {
            total += Math.floorDiv(a, m) * (n * (n - 1) / 2) + Math.floorDiv(b, m) * n;
            a = Math.floorMod(a, m);
            b = Math.floorMod(b, m);
            long top = a * n + b;
            if (top < m) return total;
            n = top / m;
            b = top % m;
            long t = m;
            m = a;
            a = t;
        }
    }

    // Lower envelope of the lines {p, q, d, since}, meaning (p * x + q) / d, over low..high.
    static List<long[]> envelope(List<long[]> lines, long low, long high) {
        lines.sort((a, b) -> a[0] * b[2] != b[0] * a[2] ? Long.compare(b[0] * a[2], a[0] * b[2]) : Long.compare(a[1] * b[2], b[1] * a[2]));
        List<long[]> kept = new ArrayList<>();
        long lastP = 0, lastD = 0;
        for (long[] line : lines) {
            if (lastD != 0 && line[0] * lastD == lastP * line[2]) continue;
            lastP = line[0];
            lastD = line[2];
            line[3] = low;
            while (!kept.isEmpty()) {
                long[] top = kept.get(kept.size() - 1);
                long k = top[0] * line[2] - line[0] * top[2];
                long first = upDiv(line[1] * top[2] - top[1] * line[2], k);
                if (first <= top[3]) {
                    kept.remove(kept.size() - 1);
                    continue;
                }
                line[3] = first;
                break;
            }
            if (line[3] <= high) kept.add(line);  // viz: line
        }
        return kept;
    }

    // side is W; rules[i] = {a, b, c}. Return the number of legal points.
    static long countPegs(long side, long[][] rules) {
        long low = -side, high = side;
        List<long[]> ceilings = new ArrayList<>(), floors = new ArrayList<>();
        ceilings.add(new long[] {0, side, 1, 0});
        floors.add(new long[] {0, side, 1, 0});
        for (long[] r : rules) {
            long a = r[0], b = r[1], c = r[2];
            if (b > 0) ceilings.add(new long[] {-a, c, b, 0});
            else if (b < 0) floors.add(new long[] {-a, c, -b, 0});
            else if (a > 0) high = Math.min(high, Math.floorDiv(c, a));
            else low = Math.max(low, upDiv(c, a));
        }
        if (low > high) return 0;
        List<long[]> up = envelope(ceilings, low, high), down = envelope(floors, low, high);
        long total = 0, x = low;
        int i = 0, j = 0;
        while (x <= high) {
            long end = high;
            if (i + 1 < up.size()) end = Math.min(end, up.get(i + 1)[3] - 1);
            if (j + 1 < down.size()) end = Math.min(end, down.get(j + 1)[3] - 1);
            long[] u = up.get(i), v = down.get(j);
            long k = u[0] * v[2] + v[0] * u[2], m = -(u[1] * v[2] + v[1] * u[2]);
            long left = x, right = end;
            if (k > 0) left = Math.max(left, upDiv(m, k));
            else if (k < 0) right = Math.min(right, Math.floorDiv(m, k));
            else if (m > 0) right = left - 1;
            if (left <= right) {
                long width = right - left + 1;
                total += width + floorSum(width, u[2], u[0], u[0] * left + u[1]) + floorSum(width, v[2], v[0], v[0] * left + v[1]);  // viz: piece
            }
            x = end + 1;
            if (i + 1 < up.size() && up.get(i + 1)[3] == x) i++;
            if (j + 1 < down.size() && down.get(j + 1)[3] == x) j++;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long side = in.nextLong();
        long[][] rules = new long[n][3];
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < 3; j++) rules[i][j] = in.nextLong();
        }
        System.out.println(countPegs(side, rules));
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
