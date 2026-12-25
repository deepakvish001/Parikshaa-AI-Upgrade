import java.io.*;
import java.util.*;

public class Main {
    static int[] value, chain, length;
    static int width, top, stops;

    static void rebuild(int k) {
        int best = 0, size = 0;
        for (int i = k * width; i < Math.min(value.length, (k + 1) * width); i++) {
            if (value[i] > best) {
                best = value[i];
                chain[k * width + size++] = best;
            }
        }
        length[k] = size;
    }

    static void scan(int from, int to) {
        for (int i = from; i < to; i++) {
            if (value[i] > top) {
                top = value[i];
                stops++;
            }
        }
    }

    // Event i is (type[i], a[i], b[i]) as in the input, trays counted from 1. Return the stops of each walk.
    static List<Integer> countStops(int[] values, int[] type, int[] a, int[] b) {
        value = values;
        int n = value.length;
        width = (int) Math.sqrt(n) + 1;
        int blocks = (n - 1) / width + 1;
        chain = new int[blocks * width];
        length = new int[blocks];
        List<Integer> out = new ArrayList<>();
        for (int k = 0; k < blocks; k++) rebuild(k);
        for (int e = 0; e < type.length; e++) {
            if (type[e] == 1) {
                int x = a[e] - 1, y = b[e];
                value[x] = y;
                rebuild(x / width);  // viz: change
            } else {
                int low = a[e] - 1, high = b[e] - 1;
                int first = low / width, last = high / width;
                top = 0;
                stops = 0;
                scan(low, first == last ? high + 1 : (first + 1) * width);
                if (first != last) {
                    for (int k = first + 1; k < last; k++) {
                        int from = k * width, to = from + length[k];
                        if (chain[to - 1] > top) {
                            int lo = from, hi = to;
                            while (lo < hi) {
                                int mid = (lo + hi) / 2;
                                if (chain[mid] > top) hi = mid;
                                else lo = mid + 1;
                            }
                            stops += to - lo;
                            top = chain[to - 1];
                        }
                    }
                    scan(last * width, high + 1);
                }
                out.add(stops);  // viz: walk
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] values = new int[n], type = new int[q], a = new int[q], b = new int[q];
        for (int i = 0; i < n; i++) values[i] = in.nextInt();
        for (int i = 0; i < q; i++) {
            type[i] = in.nextInt();
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int v : countStops(values, type, a, b)) sb.append(v).append('\n');
        System.out.print(sb);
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
