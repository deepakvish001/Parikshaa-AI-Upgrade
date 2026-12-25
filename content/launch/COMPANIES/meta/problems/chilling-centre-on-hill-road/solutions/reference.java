import java.io.*;
import java.util.*;

public class Main {
    // farm i is at xs[i] with ws[i] cans. Fill points[i]; return the sum of all the daily costs.
    static long centreReport(long a, long b, long[] xs, long[] ws, long[] points) {
        PriorityQueue<long[]> low = new PriorityQueue<>((s, t) -> Long.compare(t[0], s[0]));
        PriorityQueue<long[]> high = new PriorityQueue<>((s, t) -> Long.compare(s[0], t[0]));
        long lowCans = 0, lowSum = 0, highCans = 0, highSum = 0;
        long total = 0;
        for (int i = 0; i < xs.length; i++) {
            long x = xs[i], w = ws[i];
            if (!low.isEmpty() && x <= low.peek()[0]) {
                low.add(new long[] {x, w});  // viz: join
                lowCans += w;
                lowSum += x * w;
            } else {
                high.add(new long[] {x, w});  // viz: join2
                highCans += w;
                highSum += x * w;
            }
            long needCans = b * (lowCans + highCans);
            while ((a + b) * lowCans < needCans) {
                long[] f = high.poll();
                low.add(f);  // viz: down
                lowCans += f[1];
                lowSum += f[0] * f[1];
                highCans -= f[1];
                highSum -= f[0] * f[1];
            }
            while ((a + b) * (lowCans - low.peek()[1]) >= needCans) {
                long[] f = low.poll();
                high.add(f);  // viz: up
                lowCans -= f[1];
                lowSum -= f[0] * f[1];
                highCans += f[1];
                highSum += f[0] * f[1];
            }
            long p = low.peek()[0];
            long cost = a * (p * lowCans - lowSum) + b * (highSum - p * highCans);
            total += cost;
            points[i] = p;  // viz: report
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        long a = in.nextLong();
        long b = in.nextLong();
        long[] xs = new long[q];
        long[] ws = new long[q];
        for (int i = 0; i < q; i++) {
            xs[i] = in.nextLong();
            ws[i] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        long[] points = new long[q];
        long total = centreReport(a, b, xs, ws, points);
        for (long p : points) out.append(p).append('\n');
        out.append(total).append('\n');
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
