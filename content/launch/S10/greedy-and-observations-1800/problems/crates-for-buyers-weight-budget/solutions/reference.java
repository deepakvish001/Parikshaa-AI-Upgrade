import java.io.*;
import java.util.*;

public class Main {
    static int maxServed(int[] w, int[] p, int[] need, int[] money) {
        int n = w.length, m = need.length;
        int[][] crates = new int[n][];
        int[][] buyers = new int[m][];
        for (int i = 0; i < n; i++) crates[i] = new int[] {w[i], p[i]};
        for (int j = 0; j < m; j++) buyers[j] = new int[] {need[j], money[j]};
        Arrays.sort(crates, (x, y) -> y[0] - x[0]);
        Arrays.sort(buyers, (x, y) -> y[0] - x[0]);
        TreeMap<Integer, Integer> store = new TreeMap<>();
        int added = 0, served = 0;
        for (int[] buyer : buyers) {
            while (added < n && crates[added][0] >= buyer[0]) {
                store.merge(crates[added][1], 1, Integer::sum);  // viz: add
                added++;
            }
            Integer price = store.floorKey(buyer[1]);
            if (price == null) continue;
            if (store.get(price) == 1) store.remove(price);
            else store.merge(price, -1, Integer::sum);
            served++;  // viz: give
        }
        return served;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] w = new int[n];
        int[] p = new int[n];
        int[] need = new int[m];
        int[] money = new int[m];
        for (int i = 0; i < n; i++) {
            w[i] = in.nextInt();
            p[i] = in.nextInt();
        }
        for (int j = 0; j < m; j++) {
            need[j] = in.nextInt();
            money[j] = in.nextInt();
        }
        System.out.println(maxServed(w, p, need, money));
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
