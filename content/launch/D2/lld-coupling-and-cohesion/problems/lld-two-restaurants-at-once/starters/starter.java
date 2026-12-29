import java.io.*;
import java.util.*;

interface Till {
    void charge(int table, long rupees);
}

class Shared {
    static final Map<String, Long> prices = new HashMap<>();
    static final List<String[]> waiting = new ArrayList<>();
    static final Map<Integer, Long> dues = new HashMap<>();
    static long cash = 0;
}

class Menu {
    // TODO: give every object its own data, and let Shared go
    void setPrice(String dish, long rupees) { Shared.prices.put(dish, rupees); }
    boolean remove(String dish) { return Shared.prices.remove(dish) != null; }
    long price(String dish) { return Shared.prices.getOrDefault(dish, -1L); }
}

class Cashier implements Till {
    public void charge(int table, long rupees) { Shared.dues.merge(table, rupees, Long::sum); }
    long due(int table) { return Shared.dues.getOrDefault(table, 0L); }
    long pay(int table) {
        long rupees = due(table);
        Shared.dues.remove(table);
        Shared.cash += rupees;
        return rupees;
    }

    long cash() { return Shared.cash; }
}

class Kitchen {
    private final int size;
    Kitchen(Menu menu, Till till, int size) { this.size = size; }
    String order(int table, String dish) {
        if (!Shared.prices.containsKey(dish)) return "unknown";
        if (Shared.waiting.size() >= size) return "full";
        Shared.waiting.add(new String[] {"" + table, dish, "" + Shared.prices.get(dish)});
        return "ok";
    }

    String cookNext() {
        if (Shared.waiting.isEmpty()) return "-";
        String[] w = Shared.waiting.remove(0);
        Shared.dues.merge(Integer.parseInt(w[0]), Long.parseLong(w[2]), Long::sum);
        return w[0] + " " + w[1];
    }

    int cancel(int table) {
        int before = Shared.waiting.size();
        Shared.waiting.removeIf(w -> w[0].equals("" + table));
        return before - Shared.waiting.size();
    }

    int waiting() { return Shared.waiting.size(); }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Menu> menus = new HashMap<>();
        Map<String, Till> tills = new HashMap<>();
        Map<String, Kitchen> kitchens = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String kind = in.next(), name = in.next();
            Object answer = null;
            switch (kind) {
                case "menu" -> menus.put(name, new Menu());
                case "cashier" -> tills.put(name, new Cashier());
                case "diary" -> tills.put(name, (table, rupees) ->
                    out.append(name).append(": ").append(table).append(' ').append(rupees).append('\n'));
                case "kitchen" -> kitchens.put(name, new Kitchen(menus.get(in.next()), tills.get(in.next()), in.nextInt()));
                case "price" -> menus.get(name).setPrice(in.next(), in.nextLong());
                case "remove" -> answer = menus.get(name).remove(in.next()) ? "ok" : "unknown";
                case "ask" -> answer = menus.get(name).price(in.next());
                case "order" -> answer = kitchens.get(name).order(in.nextInt(), in.next());
                case "cook" -> answer = kitchens.get(name).cookNext();
                case "cancel" -> answer = kitchens.get(name).cancel(in.nextInt());
                case "waiting" -> answer = kitchens.get(name).waiting();
                case "due" -> answer = ((Cashier) tills.get(name)).due(in.nextInt());
                case "pay" -> answer = ((Cashier) tills.get(name)).pay(in.nextInt());
                default -> answer = ((Cashier) tills.get(name)).cash();
            }
            if (answer != null) out.append(answer).append('\n');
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
