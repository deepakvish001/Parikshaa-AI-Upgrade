import java.io.*;
import java.util.*;

interface Visitor {
    void visitBook(Book book);
    void visitFruit(Fruit fruit);
    void visitLamp(Lamp lamp);
}

interface Item {
    void accept(Visitor visitor);
}

class Book implements Item {
    private final String name;
    private final long price, pages;

    Book(String name, long price, long pages) {
        this.name = name;
        this.price = price;
        this.pages = pages;
    }

    String name() { return name; }
    long price() { return price; }
    long pages() { return pages; }

    public void accept(Visitor visitor) {} // TODO
}

class Fruit implements Item {
    private final String name;
    private final long perKilo, grams;

    Fruit(String name, long perKilo, long grams) {
        this.name = name;
        this.perKilo = perKilo;
        this.grams = grams;
    }

    String name() { return name; }
    long perKilo() { return perKilo; }
    long grams() { return grams; }

    public void accept(Visitor visitor) {}
}

class Lamp implements Item {
    private final String name;
    private final long price, grams, watts;

    Lamp(String name, long price, long grams, long watts) {
        this.name = name;
        this.price = price;
        this.grams = grams;
        this.watts = watts;
    }

    String name() { return name; }
    long price() { return price; }
    long grams() { return grams; }
    long watts() { return watts; }

    public void accept(Visitor visitor) {}
}

class Cart {
    void add(Item item) {}

    void visit(Visitor visitor) {}
}

class TaxVisitor implements Visitor {
    public void visitBook(Book book) {}
    public void visitFruit(Fruit fruit) {}
    public void visitLamp(Lamp lamp) {}
    long total() { return 0; }
}

class WeightVisitor implements Visitor {
    public void visitBook(Book book) {}
    public void visitFruit(Fruit fruit) {}
    public void visitLamp(Lamp lamp) {}
    long total() { return 0; }
}

class LabelVisitor implements Visitor {
    public void visitBook(Book book) {}
    public void visitFruit(Fruit fruit) {}
    public void visitLamp(Lamp lamp) {}
    List<String> labels() { return new ArrayList<>(); }
}

// ---- The program around your classes. ----
class CostVisitor implements Visitor {
    long sum = 0;

    public void visitBook(Book book) { sum += book.price(); }
    public void visitFruit(Fruit fruit) { sum += fruit.perKilo() * fruit.grams() / 1000; }
    public void visitLamp(Lamp lamp) { sum += lamp.price(); }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Cart> carts = new LinkedHashMap<>();
        Cart cart = new Cart();
        carts.put("main", cart);
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "cart" -> cart = carts.computeIfAbsent(in.next(), k -> new Cart());
                case "book" -> cart.add(new Book(in.next(), in.nextLong(), in.nextLong()));
                case "fruit" -> cart.add(new Fruit(in.next(), in.nextLong(), in.nextLong()));
                case "lamp" -> cart.add(new Lamp(in.next(), in.nextLong(), in.nextLong(), in.nextLong()));
                case "tax" -> {
                    TaxVisitor visitor = new TaxVisitor();
                    cart.visit(visitor);
                    out.append(visitor.total()).append('\n');
                }
                case "weight" -> {
                    WeightVisitor visitor = new WeightVisitor();
                    cart.visit(visitor);
                    out.append(visitor.total()).append('\n');
                }
                case "cost" -> {
                    CostVisitor visitor = new CostVisitor();
                    cart.visit(visitor);
                    out.append(visitor.sum).append('\n');
                }
                case "truck" -> {
                    WeightVisitor visitor = new WeightVisitor();
                    for (Cart one : carts.values()) one.visit(visitor);
                    out.append(visitor.total()).append('\n');
                }
                default -> {
                    LabelVisitor visitor = new LabelVisitor();
                    cart.visit(visitor);
                    visitor.labels().add("scribble"); // the caller's own list
                    String line = String.join(" ", visitor.labels());
                    out.append(line.isEmpty() ? "-" : line).append('\n');
                }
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
