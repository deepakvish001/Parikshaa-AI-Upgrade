import java.io.*;
import java.util.*;

public class Main {
    // min-heap of longs; a left heap stores negated values
    static void push(long[] heap, int size, long value) {
        int i = size;
        while (i > 0 && heap[(i - 1) / 2] > value) {
            heap[i] = heap[(i - 1) / 2];
            i = (i - 1) / 2;
        }
        heap[i] = value;
    }

    static void replaceTop(long[] heap, int size, long value) {
        int i = 0;
        while (2 * i + 1 < size) {
            int c = 2 * i + 1;
            if (c + 1 < size && heap[c + 1] < heap[c]) c++;
            if (heap[c] >= value) break;
            heap[i] = heap[c];
            i = c;
        }
        heap[i] = value;
    }

    static long costWithFirst(int[] a, int[] g, long t, long[] left, long[] right) {
        int n = a.length;
        java.util.Arrays.fill(left, 0, n, -t);
        java.util.Arrays.fill(right, 0, n, t);
        int sizeLeft = n, sizeRight = n;
        long widen = 0, base = Math.abs(t - a[0]);
        for (int i = 1; i < n; i++) {
            widen += g[i - 1];
            long x = a[i], low = -left[0] - widen, high = right[0] + widen;
            if (x < low) {
                base += low - x;
                replaceTop(left, sizeLeft, -(x + widen));
                push(left, sizeLeft++, -(x + widen));
                push(right, sizeRight++, low - widen);
            } else if (x > high) {
                base += x - high;
                replaceTop(right, sizeRight, x - widen);
                push(right, sizeRight++, x - widen);
                push(left, sizeLeft++, -(high + widen));
            } else {
                push(left, sizeLeft++, -(x + widen));
                push(right, sizeRight++, x - widen);
            }
        }
        long y = Math.min(Math.max(-left[0] - widen, t - g[n - 1]), t + g[n - 1]);
        for (int i = 0; i < sizeLeft; i++) base += Math.max(0L, -left[i] - widen - y);
        for (int i = 0; i < sizeRight; i++) base += Math.max(0L, y - right[i] - widen);
        return base;
    }

    // |h[i] - h[i + 1]| <= g[i], and g[n - 1] is for the last and first plot. Return the cost.
    static long ringCost(int[] a, int[] g) {
        long[] left = new long[3 * a.length], right = new long[3 * a.length];
        long lo = a[0], hi = a[0];
        for (int v : a) {
            lo = Math.min(lo, v);
            hi = Math.max(hi, v);
        }
        while (lo < hi) {
            long mid = (lo + hi) / 2;
            if (costWithFirst(a, g, mid, left, right) <= costWithFirst(a, g, mid + 1, left, right))  // viz: probe
                hi = mid;
            else
                lo = mid + 1;
        }
        return costWithFirst(a, g, lo, left, right);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n], g = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) g[i] = in.nextInt();
        System.out.println(ringCost(a, g));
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
