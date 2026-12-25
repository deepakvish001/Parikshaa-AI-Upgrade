import java.io.*;
import java.util.*;

public class Main {
    // Return the answers to the events of type 3.
    static List<Long> cheapestQuotes(int q, int[] kind, long[] x, long[] y) {
        TreeSet<Long> asked = new TreeSet<>();
        for (int i = 0; i < q; i++)
            if (kind[i] == 3) asked.add(x[i]);
        int size = asked.size();
        long[] xs = new long[size];
        int k = 0;
        for (long h : asked) xs[k++] = h;
        long[] slope = new long[4 * size], base = new long[4 * size];
        boolean[] used = new boolean[4 * size];
        List<Long> out = new ArrayList<>();
        long addRate = 0, addFee = 0;
        for (int i = 0; i < q; i++) {
            if (kind[i] == 1) {
                long m = y[i] - addRate, c = x[i] - addFee;
                int node = 1, lo = 0, hi = size - 1;
                while (true) {
                    if (!used[node]) {
                        used[node] = true;
                        slope[node] = m;
                        base[node] = c;  // viz: pin
                        break;
                    }
                    int mid = (lo + hi) / 2;
                    if (m * xs[mid] + c < slope[node] * xs[mid] + base[node]) {
                        long t = m;
                        m = slope[node];
                        slope[node] = t;
                        t = c;
                        c = base[node];
                        base[node] = t;
                    }
                    if (lo == hi) break;
                    if (m * xs[lo] + c < slope[node] * xs[lo] + base[node]) {
                        node = 2 * node;
                        hi = mid;
                    } else {
                        node = 2 * node + 1;
                        lo = mid + 1;
                    }
                }
            } else if (kind[i] == 2) {
                addRate += x[i];
                addFee += y[i];  // viz: hike
            } else {
                long h = x[i];
                int at = Arrays.binarySearch(xs, h);
                int node = 1, lo = 0, hi = size - 1;
                boolean found = false;
                long best = 0;
                while (used[node]) {
                    long value = slope[node] * h + base[node];
                    if (!found || value < best) best = value;
                    found = true;
                    if (lo == hi) break;
                    int mid = (lo + hi) / 2;
                    if (at <= mid) {
                        node = 2 * node;
                        hi = mid;
                    } else {
                        node = 2 * node + 1;
                        lo = mid + 1;
                    }
                }
                out.add(found ? best + addRate * h + addFee : -1L);  // viz: ask
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[] kind = new int[q];
        long[] x = new long[q], y = new long[q];
        for (int i = 0; i < q; i++) {
            kind[i] = in.nextInt();
            x[i] = in.nextLong();
            if (kind[i] != 3) y[i] = in.nextLong();
        }
        StringBuilder text = new StringBuilder();
        for (long answer : cheapestQuotes(q, kind, x, y)) text.append(answer).append('\n');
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
