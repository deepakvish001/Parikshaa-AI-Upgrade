import java.io.*;
import java.util.*;

public class Main {
    // Unit i has brand[i] and price[i]. Return the smallest amount to pay.
    static long cartTotal(int n, int k, int c, int[] brand, int[] price) {
        HashMap<Integer, ArrayList<Integer>> groups = new HashMap<>();
        long total = 0;
        for (int i = 0; i < n; i++) {
            groups.computeIfAbsent(brand[i], key -> new ArrayList<>()).add(price[i]);  // viz: put
            total += price[i];
        }
        ArrayList<Integer> savings = new ArrayList<>();
        for (ArrayList<Integer> prices : groups.values()) {
            prices.sort(Collections.reverseOrder());
            for (int at = k - 1; at < prices.size(); at += k) savings.add(prices.get(at));
        }
        savings.sort(Collections.reverseOrder());
        for (int i = 0; i < savings.size() && i < c; i++) total -= savings.get(i);
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), c = in.nextInt();
        int[] brand = new int[n];
        int[] price = new int[n];
        for (int i = 0; i < n; i++) {
            brand[i] = in.nextInt();
            price[i] = in.nextInt();
        }
        System.out.println(cartTotal(n, k, c, brand, price));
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
