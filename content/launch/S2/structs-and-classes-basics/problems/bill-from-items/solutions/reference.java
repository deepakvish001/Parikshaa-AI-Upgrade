import java.io.*;
import java.util.*;

public class Main {
    static class Item {
        String name;
        long price;
        int qty;

        Item(String name, long price, int qty) {
            this.name = name;
            this.price = price;
            this.qty = qty;
        }
    }

    // Add price * qty of every line. price is long, so the product is 64-bit too.
    static long billTotal(Item[] bill) {
        long total = 0;
        for (int i = 0; i < bill.length; i++) {
            long line = bill[i].price * bill[i].qty;
            total += line;  // viz: add
        }
        return total;
    }

    // Keep the index of the line with the biggest price * qty. Strict > keeps the first one on a tie.
    static int biggestLineIndex(Item[] bill) {
        int best = 0;
        for (int i = 1; i < bill.length; i++) {
            long cost = bill[i].price * bill[i].qty;
            long bestCost = bill[best].price * bill[best].qty;
            if (cost > bestCost) {  // viz: check
                best = i;  // viz: move
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        Item[] bill = new Item[n];
        for (int i = 0; i < n; i++) bill[i] = new Item(in.next(), in.nextLong(), in.nextInt());
        long total = billTotal(bill);
        int b = biggestLineIndex(bill);
        StringBuilder out = new StringBuilder();
        out.append(total).append('\n').append(bill[b].name).append('\n');
        System.out.print(out);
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
