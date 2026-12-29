import java.io.*;
import java.util.*;

abstract class Drink {
    final List<String> prepare(int cups) {
        List<String> steps = new ArrayList<>();
        if (cups == 0) return steps;
        steps.add("boil-" + cups);
        steps.add(brew(cups));
        steps.add("pour-" + cups);
        steps.add(finish(cups));
        return steps;
    }

    protected abstract String brew(int cups);

    protected abstract String finish(int cups);
}

class Tea extends Drink {
    protected String brew(int cups) { return "leaves-" + 2 * cups; }

    protected String finish(int cups) { return "milk-" + cups; }
}

class Coffee extends Drink {
    protected String brew(int cups) { return "powder-" + cups; }

    protected String finish(int cups) { return "sugar-" + 3 * cups; }
}

// ---- The program around your classes. ----
class Sharbat extends Drink {
    private int calls = 0;

    protected String brew(int cups) { return "crush-" + ++calls; }

    protected String finish(int cups) { return "ice-" + ++calls; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Drink> drinks = Map.of("tea", new Tea(), "coffee", new Coffee(), "sharbat", new Sharbat());
        for (int q = in.nextInt(); q > 0; q--) {
            List<String> steps = drinks.get(in.next()).prepare(in.nextInt());
            out.append(steps.isEmpty() ? "-" : String.join(" ", steps)).append('\n');
            steps.add("served");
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
