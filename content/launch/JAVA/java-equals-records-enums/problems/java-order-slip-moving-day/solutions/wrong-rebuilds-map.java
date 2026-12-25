import java.io.*;
import java.util.*;

public class Main {
    static class OrderKey {
        private final String name;
        private int day;

        OrderKey(String name, int day) {
            this.name = name;
            this.day = day;
        }

        int day() {
            return day;
        }

        void setDay(int day) {
            this.day = day;
        }

        @Override
        public boolean equals(Object o) {
            if (!(o instanceof OrderKey)) return false;
            OrderKey k = (OrderKey) o;
            return day == k.day && name.equals(k.name);
        }

        @Override
        public int hashCode() {
            return Objects.hash(name, day);
        }
    }

    static class OrderBook {
        private final Map<OrderKey, Integer> amounts = new HashMap<>();

        boolean add(OrderKey key, int amount) {
            return amounts.putIfAbsent(key, amount) == null;
        }

        boolean move(OrderKey key, int day) {
            if (day == key.day()) return true;
            if (amounts.containsKey(new OrderKey(key.name, day))) return false;
            key.setDay(day);
            List<Map.Entry<OrderKey, Integer>> all = new ArrayList<>();
            for (Map.Entry<OrderKey, Integer> e : amounts.entrySet()) all.add(Map.entry(e.getKey(), e.getValue()));
            amounts.clear();
            for (Map.Entry<OrderKey, Integer> e : all) amounts.put(e.getKey(), e.getValue());
            return true;
        }

        int amountOf(OrderKey key) {
            return amounts.getOrDefault(key, -1);
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        OrderBook book = new OrderBook();
        List<OrderKey> slips = new ArrayList<>();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int type = in.nextInt();
            if (type == 1) {
                OrderKey key = new OrderKey(in.next(), in.nextInt());
                if (book.add(key, in.nextInt())) {
                    slips.add(key);
                    out.append(slips.size());
                } else out.append("taken");
            } else if (type == 2) {
                OrderKey key = slips.get(in.nextInt() - 1);
                out.append(book.move(key, in.nextInt()) ? "moved" : "taken");
            } else if (type == 3) {
                out.append(book.amountOf(new OrderKey(in.next(), in.nextInt())));
            } else {
                OrderKey key = slips.get(in.nextInt() - 1);
                out.append(key.day()).append(' ').append(book.amountOf(key));
            }
            out.append('\n');
        }
        System.out.print(out);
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
