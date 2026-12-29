import java.io.*;
import java.util.*;

interface Walk {
    int rank(String rack, int pieces);
}

class Warehouse {
    Warehouse(Walk walk) {} // TODO

    boolean addRack(String rack, int room) { return false; }

    List<String> putAway(String item, int quantity) { return new ArrayList<>(); }

    int available(String item) { return 0; }

    boolean reserve(String order, String item, int quantity) { return false; }

    List<String> pick(String order) { return new ArrayList<>(); }

    boolean cancel(String order) { return false; }

    String takeBack(String order, String item, int quantity, boolean good) { return ""; }

    int damaged(String item) { return 0; }

    List<String> show(String rack) { return new ArrayList<>(); }
}

// ---- The program around your classes. ----
public class Main {
    static Walk walk(String kind, Map<String, Integer> steps) {
        if (kind.equals("nearest")) return (rack, pieces) -> steps.get(rack);
        if (kind.equals("fullest")) return (rack, pieces) -> -pieces;
        return (rack, pieces) -> pieces;
    }

    static String say(boolean b) { return b ? "yes" : "no"; }

    static String say(List<String> rows) {
        String text = rows.isEmpty() ? "-" : String.join(" ", rows);
        rows.clear();
        return text;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Warehouse house = null;
        Map<String, Integer> steps = null;
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), a = in.next();
            if (name.equals("house")) {
                steps = new HashMap<>();
                house = new Warehouse(walk(a, steps));
                continue;
            }
            switch (name) {
                case "rack" -> {
                    boolean added = house.addRack(a, in.nextInt());
                    int far = in.nextInt();
                    if (added) steps.put(a, far);
                    out.append(say(added));
                }
                case "put" -> out.append(say(house.putAway(a, in.nextInt())));
                case "available" -> out.append(house.available(a));
                case "damaged" -> out.append(house.damaged(a));
                case "show" -> out.append(say(house.show(a)));
                case "reserve" -> out.append(say(house.reserve(a, in.next(), in.nextInt())));
                case "pick" -> out.append(say(house.pick(a)));
                case "cancel" -> out.append(say(house.cancel(a)));
                default -> out.append(house.takeBack(a, in.next(), in.nextInt(), in.next().equals("good")));
            }
            out.append('\n');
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
