import java.io.*;
import java.util.*;

interface Dish {
    long price();

    String label();
}

class Dosa implements Dish {
    private final String kind;
    private final long cost;

    Dosa(String kind, long cost) {
        this.kind = kind;
        this.cost = cost;
    }

    public long price() { return cost; }

    public String label() { return kind; }
}

class Topping implements Dish {
    private final Dish inside;
    private final String word;
    private final long cost;

    Topping(Dish inside, String word, long cost) {
        this.inside = inside;
        this.word = word;
        this.cost = cost;
    }

    public long price() { return inside.price() + cost; }

    public String label() { return inside.label() + "+" + word; }
}

class Family implements Dish {
    private final Dish inside;

    Family(Dish inside) { this.inside = inside; }

    public long price() { return 2 * inside.price(); }

    public String label() { return "family(" + inside.label() + ")"; }
}

// ---- The program around your classes. ----
class Special implements Dish {
    static long board = 50;

    public long price() { return board; }

    public String label() { return "special"; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Dish> dishes = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), x = in.next();
            switch (name) {
                case "dosa" -> dishes.put(x, new Dosa(in.next(), in.nextLong()));
                case "special" -> dishes.put(x, new Special());
                case "board" -> Special.board = Long.parseLong(x);
                case "top" -> dishes.put(x, new Topping(dishes.get(in.next()), in.next(), in.nextLong()));
                case "family" -> dishes.put(x, new Family(dishes.get(in.next())));
                case "price" -> out.append(dishes.get(x).price()).append('\n');
                default -> out.append(dishes.get(x).label()).append('\n');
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
