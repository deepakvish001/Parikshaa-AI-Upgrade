import java.io.*;
import java.util.*;

public class Main {
    // cards holds n numbers. Return true if they split into packs of k in a row.
    static boolean canPack(int n, int k, int[] cards) {
        if (n % k != 0) return false;
        TreeMap<Integer, Integer> count = new TreeMap<>();
        for (int card : cards) count.merge(card, 1, Integer::sum);
        for (int low : count.keySet()) {
            int copies = count.get(low);
            if (copies == 0) continue;
            for (int value = low; value < low + k; value++) {
                int left = count.getOrDefault(value, 0);
                if (left < copies) return false;
                count.put(value, left - copies);  // viz: take
            }
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] cards = new int[n];
        for (int i = 0; i < n; i++) cards[i] = in.nextInt();
        System.out.println(canPack(n, k, cards) ? "YES" : "NO");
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
