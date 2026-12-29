import java.io.*;
import java.util.*;

interface ChangeMaker {
    List<Integer> pick(int amount, Map<Integer, Integer> coins);
}

class LargestFirst implements ChangeMaker {
    public List<Integer> pick(int amount, Map<Integer, Integer> coins) { return new ArrayList<>(); } // TODO
}

class SnackMachine {
    SnackMachine(ChangeMaker changeMaker) {}

    boolean openService() { return false; }

    boolean closeService() { return false; }

    boolean load(String slot, int price, int count) { return false; }

    boolean addCoins(int value, int count) { return false; }

    boolean insert(int value) { return false; }

    int credit() { return 0; }

    String buy(String slot) { return ""; }

    int cancel() { return 0; }

    List<Integer> takeTray() { return new ArrayList<>(); }

    int cash() { return 0; }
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
