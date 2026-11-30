import java.io.*;
import java.util.*;

public class Main {
    static class Item {
        String name;
        int price;
        int qty;

        Item(String name, int price, int qty) {
            this.name = name;
            this.price = price;
            this.qty = qty;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        Item[] bill = new Item[n];
        for (int i = 0; i < n; i++) bill[i] = new Item(in.next(), in.nextInt(), in.nextInt());
        // Wrong: int * int is computed in 32 bits. 10^9 * 3 wraps around to a negative number
        // before it is ever added to the long total, so both the total and the biggest line can be wrong.
        long total = 0;
        int best = 0;
        for (int i = 0; i < n; i++) {
            int cost = bill[i].price * bill[i].qty;
            total += cost;
            int bestCost = bill[best].price * bill[best].qty;
            if (cost > bestCost) best = i;
        }
        System.out.println(total);
        System.out.println(bill[best].name);
    }
}

// Reads words and numbers fast. You only call in.next(), in.nextInt() or in.nextLong().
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
