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

    // Keep the index of the cheapest record. Strict < keeps the first one on a tie.
    static int cheapestIndex(Item[] cart) {
        int best = 0;
        for (int i = 1; i < cart.length; i++) {
            int cur = cart[i].price;
            int bestPrice = cart[best].price;
            if (cur < bestPrice) {  // viz: check
                best = i;  // viz: move
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        Item[] cart = new Item[n];
        for (int i = 0; i < n; i++) cart[i] = new Item(in.next(), in.nextInt());
        int b = cheapestIndex(cart);
        StringBuilder out = new StringBuilder();
        out.append(cart[b].name).append(' ').append(cart[b].price).append('\n');  // viz: print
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
