import java.io.*;
import java.util.*;

public class Main {
    // kind[i] is 'B' or 'S'. Return the total kilos still waiting at the end.
    static long unmatchedKilos(char[] kind, int[] price, int[] kilos) {
        PriorityQueue<long[]> buy = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        PriorityQueue<long[]> sell = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        long total = 0;
        for (int i = 0; i < kind.length; i++) {
            long sign = kind[i] == 'B' ? 1 : -1;
            PriorityQueue<long[]> own = kind[i] == 'B' ? buy : sell;
            PriorityQueue<long[]> other = kind[i] == 'B' ? sell : buy;
            long left = kilos[i];
            while (left > 0 && !other.isEmpty() && other.peek()[0] <= sign * price[i]) {
                long[] best = other.peek();
                long traded = Math.min(left, best[1]);
                left -= traded;
                total -= traded;
                best[1] -= traded;
                if (best[1] == 0) other.poll();
            }
            total += left;  // viz: order
            if (left > 0) own.add(new long[] {-sign * price[i], left});
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        char[] kind = new char[n];
        int[] price = new int[n], kilos = new int[n];
        for (int i = 0; i < n; i++) {
            kind[i] = in.next().charAt(0);
            price[i] = in.nextInt();
            kilos[i] = in.nextInt();
        }
        System.out.println(unmatchedKilos(kind, price, kilos));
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
