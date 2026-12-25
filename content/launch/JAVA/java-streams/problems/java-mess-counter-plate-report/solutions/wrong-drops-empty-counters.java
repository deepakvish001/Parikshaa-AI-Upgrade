import java.io.*;
import java.util.*;
import java.util.stream.*;

public class Main {
    record Order(String counter, List<String> dishes) {}

    static List<String> counterReport(List<Order> orders) {
        TreeMap<String, List<Order>> groups = orders.stream().filter(o -> !o.dishes().isEmpty())
                .collect(Collectors.groupingBy(Order::counter, TreeMap::new, Collectors.toList()));
        return groups.entrySet().stream().map(e -> {
            List<String> served = e.getValue().stream()
                    .flatMap(o -> o.dishes().stream())
                    .collect(Collectors.toList());
            String menu = served.stream().distinct().sorted().collect(Collectors.joining(","));
            return e.getKey() + " " + e.getValue().size() + " " + served.size() + " " + (menu.isEmpty() ? "-" : menu);
        }).collect(Collectors.toList());
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        List<Order> orders = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            String counter = in.next();
            int m = in.nextInt();
            List<String> dishes = new ArrayList<>();
            for (int j = 0; j < m; j++) dishes.add(in.next());
            orders.add(new Order(counter, dishes));
        }
        System.out.println(String.join("\n", counterReport(orders)));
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
