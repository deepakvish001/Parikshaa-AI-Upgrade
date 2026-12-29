import java.io.*;
import java.util.*;

interface Dish {
    long price();

    String label();
}

class Dosa implements Dish {
    Dosa(String kind, long cost) {} // TODO

    public long price() { return 0; }

    public String label() { return ""; }
}

class Topping implements Dish {
    Topping(Dish inside, String word, long cost) {}

    public long price() { return 0; }

    public String label() { return ""; }
}

class Family implements Dish {
    Family(Dish inside) {}

    public long price() { return 0; }

    public String label() { return ""; }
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
