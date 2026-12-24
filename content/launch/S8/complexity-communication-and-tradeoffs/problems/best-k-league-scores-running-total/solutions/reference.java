import java.io.*;
import java.util.*;

public class Main {
    static long[] bestTotals(int[] scores, int k) {
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        long total = 0;
        long[] out = new long[scores.length];
        for (int i = 0; i < scores.length; i++) {
            int score = scores[i];
            if (heap.size() < k) {
                heap.add(score);
                total += score;
            } else if (score > heap.peek()) {
                total += score - heap.poll();
                heap.add(score);
            }
            out[i] = total;  // viz: rate
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] scores = new int[n];
        for (int i = 0; i < n; i++) scores[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long t : bestTotals(scores, k)) out.append(t).append(' ');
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
