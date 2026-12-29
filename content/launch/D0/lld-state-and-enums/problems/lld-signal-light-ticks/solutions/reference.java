import java.io.*;
import java.util.*;

enum Colour { RED, GREEN, YELLOW }

class Signal {
    private final Map<Colour, Integer> hold = new EnumMap<>(Colour.class);
    private Colour colour = Colour.RED;
    private int left;

    Signal(int red, int green, int yellow) {
        hold.put(Colour.RED, red);
        hold.put(Colour.GREEN, green);
        hold.put(Colour.YELLOW, yellow);
        left = red;
    }

    Colour colour() { return colour; }

    int left() { return left; }

    void tick() {
        left--;
        if (left == 0) jump(Colour.values()[(colour.ordinal() + 1) % Colour.values().length]);
    }

    void jump(Colour colour) {
        this.colour = colour;
        left = hold.get(colour);
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Signal> signals = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next(), name = in.next();
            Signal signal = signals.get(name);
            switch (command) {
                case "new" -> signals.put(name, new Signal(in.nextInt(), in.nextInt(), in.nextInt()));
                case "tick" -> {
                    for (int times = in.nextInt(); times > 0; times--) signal.tick();
                }
                case "jump" -> signal.jump(Colour.valueOf(in.next()));
                default -> out.append(signal.colour()).append(' ').append(signal.left()).append('\n');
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
