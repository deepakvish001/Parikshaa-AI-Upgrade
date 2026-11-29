import java.io.*;
import java.util.*;

public class Main {
    static class Item {
        String name;
        int price;

        Item(String name, int price) {
            this.name = name;
            this.price = price;
        }
    }

    // Return the index of the item with the lowest price.
    // On a tie, return the index of the first such item.
    static int cheapestIndex(Item[] cart) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        Item[] cart = new Item[n];
        for (int i = 0; i < n; i++) cart[i] = new Item(in.next(), in.nextInt());
        int b = cheapestIndex(cart);
        StringBuilder out = new StringBuilder();
        out.append(cart[b].name).append(' ').append(cart[b].price).append('\n');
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
