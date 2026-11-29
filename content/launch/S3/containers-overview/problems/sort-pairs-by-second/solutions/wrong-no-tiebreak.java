import java.io.*;
import java.util.*;

public class Main {
    record Order(int a, int b) {}

    // Bug: sorts by the day b only. Arrays.sort on objects is stable, so orders with the same day
    // stay in input order instead of going by order number.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        Order[] orders = new Order[n];
        for (int i = 0; i < n; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            orders[i] = new Order(Integer.parseInt(st.nextToken()), Integer.parseInt(st.nextToken()));
        }
        Arrays.sort(orders, Comparator.comparingInt(Order::b));
        StringBuilder out = new StringBuilder();
        for (Order o : orders) out.append(o.a()).append(' ').append(o.b()).append('\n');
        System.out.print(out);
    }
}
