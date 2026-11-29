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

    // Return the sum of price * qty over every line of the bill (it can pass 2^31 - 1).
    static long billTotal(Item[] bill) {
        // TODO: your code here
        return 0;
    }

    // Return the index of the line with the biggest price * qty.
    // On a tie, return the index of the first such line.
    static int biggestLineIndex(Item[] bill) {
        // TODO: your code here
        return 0;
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
