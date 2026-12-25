import java.io.*;
import java.util.*;

public class Main {
    static long[] x, h;

    static int add(int[] st, int size, int i) {
        while (size > 1) {
            int p = st[size - 2], q = st[size - 1];
            if ((x[q] - x[p]) * (h[i] - h[p]) - (h[q] - h[p]) * (x[i] - x[p]) < 0) break;
            size--;
        }
        st[size] = i;
        return size + 1;
    }

    static long edge(int p, int q) {
        return (x[q] - x[p]) * (h[p] + h[q]);
    }

    static long wall(int[] st, int size) {
        long s = 0;
        for (int i = 1; i < size; i++) s += edge(st[i - 1], st[i]);
        return s;
    }

    // x[i], h[i] describe pole i+1. Return {pole number, twice the area}.
    static long[] removePole() {
        int n = x.length;
        int[] hull = new int[n];
        int size = 0;
        for (int i = 0; i < n; i++) {
            size = add(hull, size, i);  // viz: push
        }
        long total = wall(hull, size), best = Long.MAX_VALUE;
        int pole = 0;
        boolean[] corner = new boolean[n];
        for (int i = 0; i < size; i++) corner[hull[i]] = true;
        for (int i = 1; i < n - 1; i++)
            if (!corner[i]) {
                best = total;
                pole = i + 1;
                break;
            }
        int[] part = new int[n];
        for (int c = 1; c + 1 < size; c++) {
            int left = hull[c - 1], gone = hull[c], right = hull[c + 1];
            part[0] = left;
            int m = 1;
            for (int i = left + 1; i <= right; i++)
                if (i != gone) m = add(part, m, i);
            long value = total - edge(left, gone) - edge(gone, right) + wall(part, m);
            if (value < best || (value == best && gone + 1 < pole)) {
                best = value; pole = gone + 1;  // viz: better
            }
        }
        return new long[] {pole, best};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        x = new long[n];
        h = new long[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextLong();
            h[i] = in.nextLong();
        }
        long[] answer = removePole();
        System.out.println(answer[0] + " " + answer[1]);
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
