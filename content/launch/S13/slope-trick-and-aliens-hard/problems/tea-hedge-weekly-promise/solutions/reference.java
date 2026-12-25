import java.io.*;
import java.util.*;

public class Main {
    // A list of {place, how many}; how many = 0 asks a question.
    static class Log {
        long[] place;
        int[] many;
        int len = 0;

        Log(int cap) {
            place = new long[cap];
            many = new int[cap];
        }

        void add(long p, int m) {
            place[len] = p;
            many[len++] = m;
        }

        // Sums, over all questions, the distances from the asked place down to all points below it.
        long replay() {
            long[] places = new long[len];
            int size = 0;
            for (int j = 0; j < len; j++) if (many[j] != 0) places[size++] = place[j];
            Arrays.sort(places, 0, size);
            long[] num = new long[size + 1], summed = new long[size + 1];
            long answer = 0;
            for (int j = 0; j < len; j++) {
                long p = place[j];
                int i = 0, end = size;
                while (i < end) {
                    int mid = (i + end) / 2;
                    if (places[mid] < p) i = mid + 1;
                    else end = mid;
                }
                if (many[j] != 0) {
                    for (i++; i <= size; i += i & -i) {
                        num[i] += many[j];
                        summed[i] += p * many[j];
                    }
                } else {
                    for (; i > 0; i &= i - 1) answer += p * num[i] - summed[i];
                }
            }
            return answer;
        }
    }

    // The cost of all bushes before bush i when bush i has height wanted[i], summed over i.
    static long before(int n, int step, int[] a, int[] wanted) {
        // left: negated; true place in right = stored + off
        PriorityQueue<Long> left = new PriorityQueue<>(), right = new PriorityQueue<>();
        Log llog = new Log(4 * n), rlog = new Log(4 * n);
        long off = 0, total = 0, lowest = 0;
        for (int i = 0; i < n; i++) {
            long x = a[i], v = wanted[i];
            total += lowest;  // viz: bush
            off += step;
            long lo = i == 0 ? x : -left.peek(), hi = i == 0 ? x : right.peek() + off;
            if (i > 0 && v < lo) llog.add(-v, 0);
            if (i > 0 && v > hi) rlog.add(v - off, 0);
            int l = 1, r = 1;  // how many copies of x go to each side
            if (x < lo) {
                lowest += lo - x;
                left.poll();
                right.add(lo - off);
                llog.add(-lo, -1);
                rlog.add(lo - off, 1);
                l = 2;
                r = 0;
            } else if (x > hi) {
                lowest += x - hi;
                right.poll();
                left.add(-hi);
                rlog.add(hi - off, -1);
                llog.add(-hi, 1);
                l = 0;
                r = 2;
            }
            for (int k = 0; k < l; k++) left.add(-x);
            for (int k = 0; k < r; k++) right.add(x - off);
            if (l > 0) llog.add(-x, l);
            if (r > 0) rlog.add(x - off, r);
        }
        return total + llog.replay() + rlog.replay();
    }

    // Return the total cost of all n weeks.
    static long totalTrim(int n, int step, int[] height, int[] promise) {
        long total = before(n, step, height, promise);
        int[] h = new int[n], p = new int[n];
        for (int i = 0; i < n; i++) {
            total += Math.abs(height[i] - promise[i]);
            h[n - 1 - i] = -height[i];
            p[n - 1 - i] = -promise[i];
        }
        return total + before(n, step, h, p);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), step = in.nextInt();
        int[] height = new int[n], promise = new int[n];
        for (int i = 0; i < n; i++) height[i] = in.nextInt();
        for (int i = 0; i < n; i++) promise[i] = in.nextInt();
        System.out.println(totalTrim(n, step, height, promise));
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
