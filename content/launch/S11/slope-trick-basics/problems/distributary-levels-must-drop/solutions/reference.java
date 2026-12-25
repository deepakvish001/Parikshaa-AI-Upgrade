import java.io.*;
import java.util.*;

public class Main {
    static long branchCost(int[] a, int[] p, int[] d) {
        int n = a.length;
        List<PriorityQueue<Long>> heaps = new ArrayList<>(n);
        for (int i = 0; i < n; i++) heaps.add(new PriorityQueue<>(Collections.reverseOrder()));
        long[] shift = new long[n];
        long total = 0;
        for (int i = n - 1; i >= 0; i--) {
            PriorityQueue<Long> heap = heaps.get(i);
            long own = a[i] - shift[i];
            heap.add(own);
            heap.add(own);
            long top = heap.poll();  // viz: pop
            total += top - own;
            shift[i] += d[i];
            if (i == 0) break;
            int f = p[i] - 1;
            if (heaps.get(f).size() < heap.size()) {
                heaps.set(i, heaps.get(f));
                heaps.set(f, heap);
                long t = shift[f];
                shift[f] = shift[i];
                shift[i] = t;
            }
            for (long value : heaps.get(i)) heaps.get(f).add(value + shift[i] - shift[f]);  // viz: merge
            heaps.set(i, null);
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n], p = new int[n], d = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 1; i < n; i++) {
            p[i] = in.nextInt();
            d[i] = in.nextInt();
        }
        System.out.println(branchCost(a, p, d));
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
