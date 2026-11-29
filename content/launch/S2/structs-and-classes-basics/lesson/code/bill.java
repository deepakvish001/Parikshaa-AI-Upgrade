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

    // The whole bill.
    static long billTotal(Item[] cart) {
        long total = 0;
        for (Item it : cart) total += it.price * it.qty;
        return total;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        Item[] cart = new Item[n];
        for (int i = 0; i < n; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            cart[i] = new Item(st.nextToken(), Long.parseLong(st.nextToken()), Integer.parseInt(st.nextToken()));
        }
        System.out.println("total " + billTotal(cart));
    }
}
