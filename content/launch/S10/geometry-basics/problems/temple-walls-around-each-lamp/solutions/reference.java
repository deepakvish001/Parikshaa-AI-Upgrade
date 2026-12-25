import java.io.*;
import java.util.*;

public class Main {
    static long turnOf(long ax, long ay, long bx, long by, long px, long py) {
        return (bx - ax) * (py - ay) - (by - ay) * (px - ax);
    }

    // 1 strictly inside, 0 on the wall, -1 outside
    static int sideOf(long[] x, long[] y, long px, long py) {
        int s = x.length;
        long first = turnOf(x[0], y[0], x[1], y[1], px, py), last = turnOf(x[0], y[0], x[s - 1], y[s - 1], px, py);
        if (first < 0 || last > 0) return -1;
        int low = 1, high = s - 2;
        while (low < high) {
            int mid = (low + high + 1) / 2;
            if (turnOf(x[0], y[0], x[mid], y[mid], px, py) >= 0) low = mid;
            else high = mid - 1;
        }
        long turn = turnOf(x[low], y[low], x[low + 1], y[low + 1], px, py);
        if (turn <= 0) return turn == 0 ? 0 : -1;
        if ((low == 1 && first == 0) || (low == s - 2 && last == 0)) return 0;
        return 1;
    }

    // Wall i has sizes[i] corners, listed one wall after another in x and y. Return one answer per place.
    static int[] wallsAround(int[] sizes, long[] x, long[] y, long[] px, long[] py) {
        int m = sizes.length, start = 0;
        long[][] xs = new long[m][], ys = new long[m][];
        long[][] order = new long[m][];
        for (int w = 0; w < m; w++) {
            int s = sizes[w];
            long area = 0;
            for (int i = 0; i < s; i++) {
                int j = start + (i + s - 1) % s;
                area += x[j] * y[start + i] - y[j] * x[start + i];
            }
            xs[w] = new long[s];
            ys[w] = new long[s];
            for (int i = 0; i < s; i++) {
                int from = start + (area > 0 ? i : s - 1 - i);
                xs[w][i] = x[from];
                ys[w][i] = y[from];
            }
            order[w] = new long[] {Math.abs(area), w};
            start += s;
        }
        Arrays.sort(order, (a, b) -> Long.compare(b[0], a[0]));
        int[] answers = new int[px.length];
        for (int j = 0; j < px.length; j++) {
            int low = 0, high = m;
            while (low < high) {
                int mid = (low + high) / 2, w = (int) order[mid][1];
                if (sideOf(xs[w], ys[w], px[j], py[j]) == 1) low = mid + 1;
                else high = mid;
            }
            if (low < m && sideOf(xs[(int) order[low][1]], ys[(int) order[low][1]], px[j], py[j]) == 0) answers[j] = -1;
            else answers[j] = low;  // viz: lamp
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int[] sizes = new int[m];
        long[] x = new long[30000], y = new long[30000];
        int total = 0;
        for (int i = 0; i < m; i++) {
            sizes[i] = in.nextInt();
            for (int k = 0; k < sizes[i]; k++, total++) {
                x[total] = in.nextLong();
                y[total] = in.nextLong();
            }
        }
        int q = in.nextInt();
        long[] px = new long[q], py = new long[q];
        for (int i = 0; i < q; i++) {
            px[i] = in.nextLong();
            py[i] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (int answer : wallsAround(sizes, x, y, px, py)) out.append(answer).append(' ');
        System.out.println(out.toString().trim());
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
