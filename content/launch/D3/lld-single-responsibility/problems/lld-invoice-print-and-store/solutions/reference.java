import java.io.*;
import java.util.*;

class Item {
    final String name;
    final long price, quantity;

    Item(String name, long price, long quantity) {
        this.name = name;
        this.price = price;
        this.quantity = quantity;
    }
}

interface Printer {
    String text(Invoice invoice);
}

class Invoice {
    private final int number;
    private final List<Item> items = new ArrayList<>();

    Invoice(int number) { this.number = number; }

    void addItem(String name, long price, long quantity) { items.add(new Item(name, price, quantity)); }

    int number() { return number; }

    List<Item> items() { return new ArrayList<>(items); }

    long total() {
        long sum = 0;
        for (Item i : items) sum += i.price * i.quantity;
        return sum;
    }
}

class PaperPrinter implements Printer {
    public String text(Invoice invoice) {
        List<String> rows = new ArrayList<>();
        for (Item i : invoice.items()) rows.add(i.name + " " + i.quantity + "x" + i.price);
        String middle = rows.isEmpty() ? "empty" : String.join(", ", rows);
        return "bill " + invoice.number() + ": " + middle + " = " + invoice.total();
    }
}

class InvoiceStore {
    private final Printer printer;
    private final Map<Integer, String> texts = new HashMap<>();

    InvoiceStore(Printer printer) { this.printer = printer; }

    void save(Invoice invoice) { texts.put(invoice.number(), printer.text(invoice)); }

    String find(int number) { return texts.getOrDefault(number, "none"); }
}

// ---- The program around your classes. ----
class SmsPrinter implements Printer {
    public String text(Invoice invoice) {
        return "sms " + invoice.number() + ": " + invoice.items().size() + " items, " + invoice.total() + " rupees";
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Printer> printers = Map.of("paper", new PaperPrinter(), "sms", new SmsPrinter());
        Map<String, InvoiceStore> stores = new HashMap<>();
        for (String kind : printers.keySet()) stores.put(kind, new InvoiceStore(printers.get(kind)));
        Invoice invoice = null;
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            switch (name) {
                case "open" -> invoice = new Invoice(in.nextInt());
                case "item" -> invoice.addItem(in.next(), in.nextLong(), in.nextLong());
                case "total" -> out.append(invoice.total()).append('\n');
                case "save" -> stores.get(in.next()).save(invoice);
                case "find" -> out.append(stores.get(in.next()).find(in.nextInt())).append('\n');
                default -> out.append(printers.get(name).text(invoice)).append('\n');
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
