import java.io.*;
import java.util.*;

public class Main {
    // Return the wait of every day, 0 if no refund ever comes.
    static int[] refundWait(int[] price, int c) {
        int[] wait = new int[price.length];
        PriorityQueue<int[]> heap = new PriorityQueue<>((x, y) -> Integer.compare(y[0], x[0]));
        for (int day = 0; day < price.length; day++) {
            long need = (long) price[day] + c;
            while (!heap.isEmpty() && heap.peek()[0] >= need) {
                int old = heap.poll()[1];
                wait[old] = day - old;  // viz: pay
            }
            heap.add(new int[] {price[day], day});  // viz: join
        }
        return wait;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int c = in.nextInt();
        int[] price = new int[n];
        for (int i = 0; i < n; i++) price[i] = in.nextInt();
        int[] wait = refundWait(price, c);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(wait[i]).append(i + 1 < n ? " " : "\n");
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
