import java.io.*;
import java.util.*;

interface Part {
    String name();

    String kind();

    long watts();

    String refusal(Computer computer);
}

class Computer {
    Computer(String socket, int slots, long supply) {} // TODO

    String socket() { return ""; }

    int slots() { return 0; }

    String add(Part part) { return ""; }

    boolean remove(String name) { return false; }

    int countOf(String kind) { return 0; }

    long powerNeed() { return 0; }

    List<String> names() { return new ArrayList<>(); }
}

class Processor implements Part {
    Processor(String name, long watts, String socket) {}

    public String name() { return ""; }

    public String kind() { return "processor"; }

    public long watts() { return 0; }

    public String refusal(Computer computer) { return ""; }
}

class Memory implements Part {
    Memory(String name, long watts) {}

    public String name() { return ""; }

    public String kind() { return "memory"; }

    public long watts() { return 0; }

    public String refusal(Computer computer) { return ""; }
}

// ---- The program around your classes. ----
class Fan implements Part {
    private final String name;
    long now;

    Fan(String name, long watts) {
        this.name = name;
        this.now = watts;
    }

    public String name() { return name; }

    public String kind() { return "fan"; }

    public long watts() { return now; }

    public String refusal(Computer computer) { return computer.countOf("processor") > 0 ? "" : "cold"; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Computer> pcs = new HashMap<>();
        Map<String, Map<String, Fan>> fans = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), c = in.next();
            Computer pc = pcs.get(c);
            switch (name) {
                case "pc" -> {
                    pcs.put(c, new Computer(in.next(), in.nextInt(), in.nextLong()));
                    fans.put(c, new HashMap<>());
                }
                case "cpu" -> out.append(pc.add(new Processor(in.next(), in.nextLong(), in.next()))).append('\n');
                case "ram" -> out.append(pc.add(new Memory(in.next(), in.nextLong()))).append('\n');
                case "fan" -> {
                    Fan fan = new Fan(in.next(), in.nextLong());
                    String word = pc.add(fan);
                    if (word.equals("ok")) fans.get(c).put(fan.name(), fan);
                    out.append(word).append('\n');
                }
                case "speed" -> {
                    Fan fan = fans.get(c).get(in.next());
                    long watts = in.nextLong();
                    if (fan != null) fan.now = watts;
                }
                case "remove" -> out.append(pc.remove(in.next()) ? "yes\n" : "no\n");
                case "need" -> out.append(pc.powerNeed()).append('\n');
                case "count" -> out.append(pc.countOf(in.next())).append('\n');
                default -> out.append(pc.names().isEmpty() ? "-" : String.join(" ", pc.names())).append('\n');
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
