import java.io.*;
import java.util.*;

interface Drink {
    String name();

    Map<String, Integer> needs();
}

interface Watcher {
    void low(String ingredient, int left);
}

class BaseDrink implements Drink {
    private final String name;
    private final Map<String, Integer> needs;

    BaseDrink(String name, Map<String, Integer> needs) {
        this.name = name;
        this.needs = new HashMap<>(needs);
    }

    public String name() { return name; }

    public Map<String, Integer> needs() { return new HashMap<>(needs); }
}

class WithExtra implements Drink {
    private final Drink drink;
    private final String ingredient;
    private final int amount;

    WithExtra(Drink drink, String ingredient, int amount) {
        this.drink = drink;
        this.ingredient = ingredient;
        this.amount = amount;
    }

    public String name() { return drink.name() + "-" + ingredient; }

    public Map<String, Integer> needs() {
        Map<String, Integer> needs = drink.needs();
        needs.merge(ingredient, amount, Integer::sum);
        return needs;
    }
}

class CoffeeMachine {
    private final int capacity, lowLevel;
    private final Watcher watcher;
    private final Map<String, Drink> menu = new LinkedHashMap<>();
    private final Map<String, Integer> tanks = new HashMap<>();

    CoffeeMachine(int capacity, int lowLevel, Watcher watcher) {
        this.capacity = capacity;
        this.lowLevel = lowLevel;
        this.watcher = watcher;
    }

    void addDrink(Drink drink) { menu.put(drink.name(), drink); }

    List<String> menu() { return new ArrayList<>(menu.keySet()); }

    int refill(String ingredient, int amount) {
        int fits = Math.min(amount, capacity - left(ingredient));
        tanks.merge(ingredient, fits, Integer::sum);
        return fits;
    }

    int left(String ingredient) { return tanks.getOrDefault(ingredient, 0); }

    List<String> missing(String name) {
        List<String> result = new ArrayList<>();
        if (!menu.containsKey(name)) return result;
        new TreeMap<>(menu.get(name).needs()).forEach((ingredient, amount) -> {
            if (left(ingredient) < amount) result.add(ingredient);
        });
        return result;
    }

    int cups(String name) {
        if (!menu.containsKey(name)) return 0;
        int cups = Integer.MAX_VALUE;
        for (Map.Entry<String, Integer> e : menu.get(name).needs().entrySet()) {
            cups = Math.min(cups, left(e.getKey()) / e.getValue());
        }
        return cups;
    }

    String make(String name) {
        if (!menu.containsKey(name)) return "unknown";
        if (!missing(name).isEmpty()) return "short";
        Map<String, Integer> needs = new TreeMap<>(menu.get(name).needs());
        needs.forEach((ingredient, amount) -> tanks.merge(ingredient, -amount, Integer::sum));
        needs.forEach((ingredient, amount) -> {
            int left = left(ingredient);
            if (left < lowLevel && left + amount >= lowLevel) watcher.low(ingredient, left);
        });
        return "ok";
    }
}

// ---- The program around your classes. ----
class DoubleDrink implements Drink {
    private final Drink drink;

    DoubleDrink(Drink drink) { this.drink = drink; }

    public String name() { return "double-" + drink.name(); }

    public Map<String, Integer> needs() {
        Map<String, Integer> needs = drink.needs();
        needs.replaceAll((ingredient, amount) -> amount * 2);
        return needs;
    }
}

public class Main {
    static final StringBuilder out = new StringBuilder();
    static CoffeeMachine machine;
    static String making = "";

    static void low(String ingredient, int left) {
        out.append("low " + ingredient + " " + left + " cups " + machine.cups(making) + "\n");
    }

    static String join(List<String> words) { return words.isEmpty() ? "-" : String.join(" ", words); }

    public static void main(String[] args) throws IOException {
        In in = new In();
        Map<String, Integer> recipe = new HashMap<>();
        Map<String, Drink> drinks = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "new" -> {
                    drinks.clear();
                    machine = new CoffeeMachine(in.nextInt(), in.nextInt(), Main::low);
                }
                case "drink" -> {
                    String name = in.next();
                    recipe.clear();
                    for (int k = in.nextInt(); k > 0; k--) recipe.put(in.next(), in.nextInt());
                    drinks.put(name, new BaseDrink(name, recipe));
                    machine.addDrink(drinks.get(name));
                }
                case "extra" -> {
                    String base = in.next(), ingredient = in.next(), name = base + "-" + ingredient;
                    drinks.put(name, new WithExtra(drinks.get(base), ingredient, in.nextInt()));
                    machine.addDrink(drinks.get(name));
                }
                case "double" -> {
                    String base = in.next(), name = "double-" + base;
                    drinks.put(name, new DoubleDrink(drinks.get(base)));
                    machine.addDrink(drinks.get(name));
                }
                case "refill" -> out.append(machine.refill(in.next(), in.nextInt())).append('\n');
                case "left" -> out.append(machine.left(in.next())).append('\n');
                case "menu" -> out.append(join(machine.menu())).append('\n');
                case "missing" -> out.append(join(machine.missing(in.next()))).append('\n');
                case "cups" -> out.append(machine.cups(in.next())).append('\n');
                default -> {
                    making = in.next();
                    String word = machine.make(making);
                    out.append(word).append('\n');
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
