import java.io.*;
import java.util.*;

enum Speed { OFF, LOW, MEDIUM, HIGH }

class Fan {
    Speed speed() { return Speed.OFF; } // TODO

    boolean next() { return false; }

    boolean previous() { return false; }

    boolean off() { return false; }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Fan> fans = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next(), word = in.next();
            Fan fan = fans.get(word);
            switch (command) {
                case "new" -> fans.put(word, new Fan());
                case "speed" -> out.append(fan.speed()).append('\n');
                case "next" -> out.append(fan.next() ? "yes\n" : "no\n");
                case "previous" -> out.append(fan.previous() ? "yes\n" : "no\n");
                case "off" -> out.append(fan.off() ? "yes\n" : "no\n");
                default -> {
                    Speed wanted = Speed.valueOf(word);
                    out.append(fans.values().stream().filter(f -> f.speed() == wanted).count()).append('\n');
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
