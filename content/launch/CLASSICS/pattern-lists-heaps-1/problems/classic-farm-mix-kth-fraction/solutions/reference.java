import java.io.*;
import java.util.*;

public class Main {
    // sizes: 1 and then primes, increasing. Return {oil, water} of the k-th smallest sizes[i] / sizes[j], i < j.
    static int[] kthFraction(int[] sizes, int k) {
        int last = sizes.length - 1;
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> Long.compare((long) sizes[a[0]] * sizes[b[1]], (long) sizes[b[0]] * sizes[a[1]]));
        for (int i = 0; i < last; i++) {
            heap.add(new int[] {i, last});  // viz: seed
        }
        for (int step = 1; step < k; step++) {
            int[] top = heap.poll();  // viz: take
            if (top[1] - 1 > top[0]) heap.add(new int[] {top[0], top[1] - 1});
        }
        int[] best = heap.peek();
        return new int[] {sizes[best[0]], sizes[best[1]]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] sizes = new int[n];
        for (int i = 0; i < n; i++) sizes[i] = in.nextInt();
        int[] answer = kthFraction(sizes, k);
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
