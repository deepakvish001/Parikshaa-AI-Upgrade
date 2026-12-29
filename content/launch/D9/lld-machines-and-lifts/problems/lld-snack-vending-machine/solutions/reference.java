import java.io.*;
import java.util.*;

interface ChangeMaker {
    List<Integer> pick(int amount, Map<Integer, Integer> coins);
}

class LargestFirst implements ChangeMaker {
    public List<Integer> pick(int amount, Map<Integer, Integer> coins) {
        List<Integer> picked = new ArrayList<>();
        List<Integer> values = new ArrayList<>(coins.keySet());
        values.sort(Collections.reverseOrder());
        for (int value : values) {
            int take = Math.min(coins.get(value), amount / value);
            for (int i = 0; i < take; i++) picked.add(value);
            amount -= value * take;
        }
        return amount == 0 ? picked : new ArrayList<>();
    }
}

class SnackMachine {
    private static final List<Integer> COINS = List.of(1, 2, 5, 10, 20);

    private static class Slot {
        int price, count;
    }

    private final ChangeMaker changeMaker;
    private final Map<String, Slot> slots = new HashMap<>();
    private Map<Integer, Integer> own = new HashMap<>();
    private List<Integer> inserted = new ArrayList<>();
    private List<Integer> tray = new ArrayList<>();
    private boolean service = false;

    SnackMachine(ChangeMaker changeMaker) { this.changeMaker = changeMaker; }

    boolean openService() {
        if (service || !inserted.isEmpty()) return false;
        service = true;
        return true;
    }

    boolean closeService() {
        boolean wasOpen = service;
        service = false;
        return wasOpen;
    }

    boolean load(String slot, int price, int count) {
        if (!service) return false;
        Slot s = slots.computeIfAbsent(slot, k -> new Slot());
        s.price = price;
        s.count += count;
        return true;
    }

    boolean addCoins(int value, int count) {
        if (!service || !COINS.contains(value)) return false;
        own.merge(value, count, Integer::sum);
        return true;
    }

    boolean insert(int value) {
        if (service || !COINS.contains(value)) return false;
        inserted.add(value);
        return true;
    }

    int credit() {
        int sum = 0;
        for (int value : inserted) sum += value;
        return sum;
    }

    String buy(String slot) {
        if (service) return "service";
        Slot s = slots.get(slot);
        if (s == null) return "unknown";
        if (s.count == 0) return "sold_out";
        int change = credit() - s.price;
        if (change < 0) return "short";
        Map<Integer, Integer> pool = new HashMap<>(own);
        for (int value : inserted) pool.merge(value, 1, Integer::sum);
        List<Integer> picked = new ArrayList<>();
        if (change > 0) {
            picked = changeMaker.pick(change, new HashMap<>(pool));
            if (picked.isEmpty()) return "no_change";
        }
        for (int value : picked) pool.merge(value, -1, Integer::sum);
        own = pool;
        inserted = new ArrayList<>();
        tray.addAll(picked);
        s.count--;
        return "ok";
    }

    int cancel() {
        int back = credit();
        tray.addAll(inserted);
        inserted = new ArrayList<>();
        return back;
    }

    List<Integer> takeTray() {
        List<Integer> coins = tray;
        tray = new ArrayList<>();
        return coins;
    }

    int cash() {
        int sum = 0;
        for (Map.Entry<Integer, Integer> e : own.entrySet()) sum += e.getKey() * e.getValue();
        return sum;
    }
}

// ---- The program around your classes. ----
class SmallestFirst implements ChangeMaker {
    public List<Integer> pick(int amount, Map<Integer, Integer> coins) {
        List<Integer> picked = new ArrayList<>();
        for (int value : new TreeSet<>(coins.keySet())) {
            while (coins.get(value) > 0 && value <= amount) {
                coins.merge(value, -1, (a, b) -> a + b);
                amount -= value;
                picked.add(value);
            }
        }
        return amount == 0 ? picked : new ArrayList<>();
    }
}

public class Main {
    static String word(boolean b) { return b ? "yes" : "no"; }

    static String join(List<Integer> coins) {
        StringJoiner s = new StringJoiner(" ");
        for (int c : coins) s.add("" + c);
        return coins.isEmpty() ? "-" : s.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, SnackMachine> machines = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), m = in.next();
            if (name.equals("new")) {
                machines.put(m, new SnackMachine(in.next().equals("largest") ? new LargestFirst() : new SmallestFirst()));
                continue;
            }
            SnackMachine machine = machines.get(m);
            out.append(switch (name) {
                case "open" -> word(machine.openService());
                case "close" -> word(machine.closeService());
                case "load" -> word(machine.load(in.next(), in.nextInt(), in.nextInt()));
                case "coins" -> word(machine.addCoins(in.nextInt(), in.nextInt()));
                case "insert" -> word(machine.insert(in.nextInt()));
                case "buy" -> machine.buy(in.next());
                case "cancel" -> "" + machine.cancel();
                case "take" -> join(machine.takeTray());
                case "credit" -> "" + machine.credit();
                default -> "" + machine.cash();
            }).append('\n');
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
