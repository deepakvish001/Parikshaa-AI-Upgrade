import java.io.*;
import java.util.*;

public class Main {
    // price[0] is the price of digit 1. Return the number as a string.
    static String largestNumber(int[] price, int budget) {
        int[] most = new int[budget + 1];
        for (int money = 1; money <= budget; money++) {
            int longest = -1;
            for (int cost : price)
                if (cost <= money && most[money - cost] >= 0) longest = Math.max(longest, most[money - cost] + 1);
            most[money] = longest;  // viz: fill
        }
        if (most[budget] <= 0) return "0";
        StringBuilder digits = new StringBuilder();
        int money = budget;
        while (money > 0) {
            for (int d = 9; d >= 1; d--) {
                int cost = price[d - 1];
                if (cost <= money && most[money - cost] == most[money] - 1) {
                    digits.append(d);
                    money -= cost;
                    break;
                }
            }
        }
        return digits.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int budget = in.nextInt();
        int[] price = new int[9];
        for (int i = 0; i < 9; i++) price[i] = in.nextInt();
        System.out.println(largestNumber(price, budget));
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
