import java.io.*;
import java.util.*;

public class Main {
    static int width;
    static int[] top, days;
    static long[] sums;
    static int found;
    static long summed;

    // adds to found and summed the values that set a new record above limit
    static void records(int node, int limit) {
        while (node < width) {
            if (top[node] <= limit) return;
            int left = 2 * node;
            if (top[left] <= limit) {
                node = left + 1;
            } else {
                found += days[node];
                summed += sums[node];
                node = left;
            }
        }
        if (top[node] > limit) {
            found++;
            summed += top[node];
        }
    }

    static void pull(int node) {
        int left = 2 * node, right = left + 1;
        top[node] = Math.max(top[left], top[right]);
        found = 0;
        summed = 0;
        records(right, top[left]);
        days[node] = found;
        sums[node] = summed;
    }

    // events[j] = {1, i, x, 0} day i becomes x, {2, l, r, h} question. Returns {count, total}.
    static List<long[]> recordDays(int[] a, int[][] events) {
        int n = a.length;
        width = 1;
        while (width < n) width *= 2;
        top = new int[2 * width];
        days = new int[2 * width];
        sums = new long[2 * width];
        for (int i = 0; i < n; i++) top[width + i] = a[i];
        for (int node = width - 1; node > 0; node--) pull(node);
        List<long[]> answers = new ArrayList<>();
        int[] first = new int[64], last = new int[64];
        for (int[] e : events) {
            if (e[0] == 1) {
                int node = width + e[1] - 1;
                top[node] = e[2];
                for (node /= 2; node > 0; node /= 2) pull(node);
                continue;
            }
            int f = 0, g = 0;
            for (int lo = e[1] - 1 + width, hi = e[2] + width; lo < hi; lo /= 2, hi /= 2) {
                if ((lo & 1) == 1) first[f++] = lo++;
                if ((hi & 1) == 1) last[g++] = --hi;
            }
            while (g > 0) first[f++] = last[--g];
            int h = e[3], record = h;
            found = 0;
            summed = 0;
            for (int i = 0; i < f; i++) {
                records(first[i], record);
                record = Math.max(record, top[first[i]]);  // viz: block
            }
            answers.add(new long[] {found, summed - (long) found * h});
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[][] events = new int[q][4];
        for (int[] e : events)
            for (int i = 0; i < 4; i++) e[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long[] res : recordDays(a, events)) out.append(res[0]).append(' ').append(res[1]).append('\n');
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
