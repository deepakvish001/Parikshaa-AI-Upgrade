import java.io.*;
import java.util.*;

public class Main {
    static class Item {
        String name;
        int price;
    }

    static int cheapestIndex(Item[] cart) {
        int best = 0;
        for (int i = 1; i < cart.length; i++)
            if (cart[i].price < cart[best].price) best = i;
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        // Wrong: new Item[n] makes n empty slots (null). No Item object is ever created,
        // so cart[i].name = ... throws NullPointerException.
        Item[] cart = new Item[n];
        for (int i = 0; i < n; i++) {
            cart[i].name = in.next();
            cart[i].price = in.nextInt();
        }
        int b = cheapestIndex(cart);
        System.out.println(cart[b].name + " " + cart[b].price);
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
