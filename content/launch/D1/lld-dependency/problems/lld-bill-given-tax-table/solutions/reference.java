import java.io.*;
import java.util.*;

interface TaxTable {
    int rate(String category);
}

class RateTable implements TaxTable {
    private final Map<String, Integer> rates = new HashMap<>();

    void setRate(String category, int percent) { rates.put(category, percent); }

    public int rate(String category) { return rates.getOrDefault(category, -1); }
}

class BillCalculator {
    private final TaxTable table;
    private final List<String> categories = new ArrayList<>();
    private final List<Integer> prices = new ArrayList<>();

    BillCalculator(TaxTable table) { this.table = table; }

    boolean add(String category, int price) {
        if (table.rate(category) < 0) return false;
        categories.add(category);
        prices.add(price);
        return true;
    }

    int tax() {
        int sum = 0;
        for (int i = 0; i < prices.size(); i++) sum += prices.get(i) * table.rate(categories.get(i)) / 100;
        return sum;
    }

    int total() {
        int sum = tax();
        for (int price : prices) sum += price;
        return sum;
    }
}

// ---- The program around your classes. ----
class HolidayTable implements TaxTable {
    private final TaxTable table;

    HolidayTable(TaxTable table) { this.table = table; }

    public int rate(String category) {
        int full = table.rate(category);
        return full < 0 ? full : full / 2;
    }
}

public class Main {
    static RateTable table;
    static BillCalculator[] bills;

    static void fresh() {
        table = new RateTable();
        bills = new BillCalculator[] {null, new BillCalculator(table), new BillCalculator(new HolidayTable(table))};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        fresh();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "new" -> fresh();
                case "rate" -> table.setRate(in.next(), in.nextInt());
                case "add" -> out.append(bills[in.nextInt()].add(in.next(), in.nextInt()) ? "yes\n" : "no\n");
                case "tax" -> out.append(bills[in.nextInt()].tax()).append('\n');
                default -> out.append(bills[in.nextInt()].total()).append('\n');
            }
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
