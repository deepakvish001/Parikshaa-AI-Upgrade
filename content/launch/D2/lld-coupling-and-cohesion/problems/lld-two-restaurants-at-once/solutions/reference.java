import java.io.*;
import java.util.*;

interface Till {
    void charge(int table, long rupees);
}

class Menu {
    private final Map<String, Long> prices = new HashMap<>();

    void setPrice(String dish, long rupees) { prices.put(dish, rupees); }

    boolean remove(String dish) { return prices.remove(dish) != null; }

    long price(String dish) { return prices.getOrDefault(dish, -1L); }
}

class Cashier implements Till {
    private final Map<Integer, Long> dues = new HashMap<>();
    private long cash = 0;

    public void charge(int table, long rupees) { dues.merge(table, rupees, Long::sum); }

    long due(int table) { return dues.getOrDefault(table, 0L); }

    long pay(int table) {
        long rupees = due(table);
        dues.remove(table);
        cash += rupees;
        return rupees;
    }

    long cash() { return cash; }
}

class Kitchen {
    private static class Waiting {
        final int table;
        final String dish;
        final long rupees;

        Waiting(int table, String dish, long rupees) {
            this.table = table;
            this.dish = dish;
            this.rupees = rupees;
        }
    }

    private final Menu menu;
    private final Till till;
    private final int size;
    private final Deque<Waiting> queue = new ArrayDeque<>();

    Kitchen(Menu menu, Till till, int size) {
        this.menu = menu;
        this.till = till;
        this.size = size;
    }

    String order(int table, String dish) {
        long rupees = menu.price(dish);
        if (rupees < 0) return "unknown";
        if (queue.size() >= size) return "full";
        queue.add(new Waiting(table, dish, rupees));
        return "ok";
    }

    String cookNext() {
        if (queue.isEmpty()) return "-";
        Waiting w = queue.poll();
        till.charge(w.table, w.rupees);
        return w.table + " " + w.dish;
    }

    int cancel(int table) {
        int before = queue.size();
        queue.removeIf(w -> w.table == table);
        return before - queue.size();
    }

    int waiting() { return queue.size(); }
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
