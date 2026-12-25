import java.io.*;
import java.util.*;

public class Main {
    static long leastTime(int n, long C, int[] w, int[] p, long[] best, int[] big, boolean[] gone) {
        Arrays.fill(gone, false);
        int front = 0, back = 0, low = 0;
        long load = 0;
        PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        for (int i = 0; i < n; i++) {
            while (back > front && p[big[back - 1]] <= p[i]) gone[big[--back]] = true;
            if (back > front) heap.add(new long[] {best[big[back - 1] + 1] + 2L * p[i], big[back - 1], i});
            big[back++] = i;
            load += w[i];
            while (load > C) load -= w[low++];
            while (big[front] < low) front++;
            long value = best[low] + 2L * p[big[front]];
            while (!heap.isEmpty()) {
                long[] top = heap.peek();
                if (top[1] < low || gone[(int) top[2]]) heap.poll();
                else {
                    value = Math.min(value, top[0]);
                    break;
                }
            }
            best[i + 1] = value;
        }
        return best[n];
    }

    static long smallestCart(int n, long T, int[] w, int[] p) {
        long low = 0, high = 0, farthest = 0;
        for (int i = 0; i < n; i++) {
            low = Math.max(low, w[i]);
            high += w[i];
            farthest = Math.max(farthest, p[i]);
        }
        if (2 * farthest > T) return -1;
        long[] best = new long[n + 1];
        int[] big = new int[n];
        boolean[] gone = new boolean[n];
        while (low < high) {
            long mid = low + (high - low) / 2;
            long need = leastTime(n, mid, w, p, best, big, gone);
            if (need <= T) high = mid;  // viz: test
            else low = mid + 1;
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long T = in.nextLong();
        int[] w = new int[n], p = new int[n];
        for (int i = 0; i < n; i++) {
            w[i] = in.nextInt();
            p[i] = in.nextInt();
        }
        System.out.println(smallestCart(n, T, w, p));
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
