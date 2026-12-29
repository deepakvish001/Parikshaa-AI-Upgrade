import java.io.*;
import java.util.*;

interface Screen {
    boolean show(String text);
}

class Kitchen {
    private final Screen screen;
    private final TreeMap<Integer, String> dishes = new TreeMap<>();
    private int last = 0;

    Kitchen(Screen screen) { this.screen = screen; }

    int order(String dish) {
        dishes.put(++last, dish);
        screen.show("new " + last + " " + dish);
        return last;
    }

    String ready(int number) {
        if (!dishes.containsKey(number)) return "none";
        if (!screen.show("ready " + number + " " + dishes.get(number))) return "waiting";
        close(number);
        return "served";
    }

    String cancel(int number) {
        if (!dishes.containsKey(number)) return "none";
        screen.show("cancel " + number + " " + dishes.get(number));
        close(number);
        return "cancelled";
    }

    List<Integer> openOrders() { return new ArrayList<>(dishes.keySet()); }

    private void close(int number) {
        dishes.remove(number);
        if (dishes.isEmpty()) screen.show("all clear");
    }
}

// ---- The program around your classes. ----
class WallScreen implements Screen {
    private final String name;
    private final StringBuilder out;
    boolean watched = true;

    WallScreen(String name, StringBuilder out) {
        this.name = name;
        this.out = out;
    }

    public boolean show(String text) {
        out.append('[').append(name).append("] ").append(text).append('\n');
        return watched;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, WallScreen> screens = new HashMap<>();
        Map<String, Kitchen> kitchens = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next(), name = in.next(), said = "";
            switch (command) {
                case "kitchen" -> {
                    screens.put(name, new WallScreen(name, out));
                    kitchens.put(name, new Kitchen(screens.get(name)));
                }
                case "look" -> screens.get(name).watched = in.next().equals("yes");
                case "order" -> said += kitchens.get(name).order(in.next());
                case "ready" -> said = kitchens.get(name).ready(in.nextInt());
                case "cancel" -> said = kitchens.get(name).cancel(in.nextInt());
                default -> {
                    StringJoiner list = new StringJoiner(" ").setEmptyValue("-");
                    for (int n : kitchens.get(name).openOrders()) list.add("" + n);
                    said = list.toString();
                }
            }
            if (!said.isEmpty()) out.append(said).append('\n');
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
