import java.io.*;
import java.util.*;

public class Main {
    // Java has no pair, so a record is our pair: 2 named fields, a constructor and getters for free.
    record Order(int a, int b) {}

    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = readInt(in);
        Order[] orders = new Order[n];
        for (int i = 0; i < n; i++) {
            int a = readInt(in);
            int b = readInt(in);
            orders[i] = new Order(a, b);   // viz: read
        }
        // First by the day b; only when the days are equal, by the order number a.
        Arrays.sort(orders, Comparator.comparingInt(Order::b).thenComparingInt(Order::a));   // viz: sort
        StringBuilder out = new StringBuilder();
        for (Order o : orders) {
            out.append(o.a()).append(' ').append(o.b()).append('\n');   // viz: emit
        }
        System.out.print(out);
    }

    // Reads one whole number (all numbers here are positive).
    static int readInt(DataInputStream in) throws IOException {
        int c = in.read();
        while (c < '0' || c > '9') c = in.read();
        int value = 0;
        while (c >= '0' && c <= '9') {
            value = value * 10 + (c - '0');
            c = in.read();
        }
        return value;
    }
}
