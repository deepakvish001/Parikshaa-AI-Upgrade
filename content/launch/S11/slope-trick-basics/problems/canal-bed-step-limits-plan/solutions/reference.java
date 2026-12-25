import java.io.*;
import java.util.*;

public class Main {
    // min-heap of longs
    static long[] push(long[] heap, int size, long value) {
        int i = size;
        while (i > 0 && heap[(i - 1) / 2] > value) {
            heap[i] = heap[(i - 1) / 2];
            i = (i - 1) / 2;
        }
        heap[i] = value;
        return heap;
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

    // lo[i] <= h[i + 1] - h[i] <= hi[i] (0-indexed). Fill h and return the work.
    static long bedPlan(int[] a, int[] lo, int[] hi, long[] h) {
        int n = a.length;
        long[] left = new long[2 * n + 2], right = new long[2 * n + 2];
        int sizeLeft = 0, sizeRight = 0;
        long shiftLeft = 0, shiftRight = 0, work = 0;
        long[] best = new long[n];
        for (int i = n - 1; i >= 0; i--) {
            if (i < n - 1) {
                shiftLeft -= hi[i];
                shiftRight -= lo[i];
            }
            long x = a[i];
            if (sizeLeft > 0 && x < shiftLeft - left[0]) {
                long top = shiftLeft - left[0];
                work += top - x;
                replaceTop(left, sizeLeft, shiftLeft - x);
                push(left, sizeLeft++, shiftLeft - x);
                push(right, sizeRight++, top - shiftRight);
            } else if (sizeRight > 0 && x > right[0] + shiftRight) {
                long top = right[0] + shiftRight;
                work += x - top;
                replaceTop(right, sizeRight, x - shiftRight);
                push(right, sizeRight++, x - shiftRight);
                push(left, sizeLeft++, shiftLeft - top);
            } else {
                push(left, sizeLeft++, shiftLeft - x);
                push(right, sizeRight++, x - shiftRight);
            }
            best[i] = shiftLeft - left[0];  // viz: back
        }
        h[0] = best[0];
        for (int i = 1; i < n; i++) h[i] = Math.min(Math.max(best[i], h[i - 1] + lo[i - 1]), h[i - 1] + hi[i - 1]);
        return work;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n], lo = new int[n - 1], hi = new int[n - 1];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n - 1; i++) lo[i] = in.nextInt();
        for (int i = 0; i < n - 1; i++) hi[i] = in.nextInt();
        long[] h = new long[n];
        System.out.println(bedPlan(a, lo, hi, h));
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(h[i]).append(i + 1 < n ? " " : "");
        System.out.println(out);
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
