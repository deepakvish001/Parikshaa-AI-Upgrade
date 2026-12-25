import java.io.*;
import java.util.*;

public class Main {
    // need[i], stock[i], price[i] describe day i. Return the smallest cost, or -1.
    static long cheapestSupply(int n, int[] need, int[] stock, int[] price) {
        PriorityQueue<int[]> offers = new PriorityQueue<>((x, y) -> Integer.compare(x[0], y[0]));
        long total = 0;
        for (int i = 0; i < n; i++) {
            offers.add(new int[] {price[i], stock[i]});
            int want = need[i];
            while (want > 0 && !offers.isEmpty()) {
                int[] top = offers.peek();
                int take = Math.min(want, top[1]);
                total += (long) take * top[0];
                want -= take;
                top[1] -= take;
                if (top[1] == 0) offers.poll();
            }
            if (want > 0) return -1;  // viz: day
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] need = new int[n], stock = new int[n], price = new int[n];
        for (int i = 0; i < n; i++) {
            need[i] = in.nextInt();
            stock[i] = in.nextInt();
            price[i] = in.nextInt();
        }
        System.out.println(cheapestSupply(n, need, stock, price));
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
