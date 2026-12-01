import java.io.*;
import java.util.*;

public class Main {
    // A max-heap of the k closest so far, ordered by (distance, roll), largest first.
    // The comparator uses Long.compare and Integer.compare, never a subtraction.
    static int[] closestK(long[] h, long T, int k) {
        PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> {
            if (a[0] != b[0]) return Long.compare(b[0], a[0]);
            return Long.compare(b[1], a[1]);
        });
        for (int i = 0; i < h.length; i++) {
            int roll = i + 1;
            long d = Math.abs(h[i] - T);  // up to 3 * 10^9: needs a long
            heap.add(new long[] {d, roll});  // viz: push
            if (heap.size() > k) {
                long[] top = heap.poll();  // viz: evict
            }
        }
        // Polling gives the farthest first, so fill the answer from the back.
        int[] ans = new int[heap.size()];
        for (int j = ans.length - 1; j >= 0; j--) ans[j] = (int) heap.poll()[1];
        return ans;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long T = in.nextLong();
        long[] h = new long[n];
        for (int i = 0; i < n; i++) h[i] = in.nextLong();
        int[] ans = closestK(h, T, k);
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < ans.length; j++) {
            if (j > 0) out.append(' ');
            out.append(ans[j]);
        }
        System.out.println(out);
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
