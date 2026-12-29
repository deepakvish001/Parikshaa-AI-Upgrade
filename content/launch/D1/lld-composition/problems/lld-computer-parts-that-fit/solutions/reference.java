import java.io.*;
import java.util.*;

interface Part {
    String name();

    String kind();

    long watts();

    String refusal(Computer computer);
}

class Computer {
    private final String socket;
    private final int slots;
    private final long supply;
    private final List<Part> parts = new ArrayList<>();

    Computer(String socket, int slots, long supply) {
        this.socket = socket;
        this.slots = slots;
        this.supply = supply;
    }

    String socket() { return socket; }

    int slots() { return slots; }

    String add(Part part) {
        if (names().contains(part.name())) return "twice";
        String problem = part.refusal(this);
        if (!problem.isEmpty()) return problem;
        if (powerNeed() + part.watts() > supply) return "power";
        parts.add(part);
        return "ok";
    }

    boolean remove(String name) { return parts.removeIf(p -> p.name().equals(name)); }

    int countOf(String kind) {
        int n = 0;
        for (Part p : parts) if (p.kind().equals(kind)) n++;
        return n;
    }

    long powerNeed() {
        long sum = 0;
        for (Part p : parts) sum += p.watts();
        return sum;
    }

    List<String> names() {
        List<String> names = new ArrayList<>();
        for (Part p : parts) names.add(p.name());
        return names;
    }
}

class Processor implements Part {
    private final String name, socket;
    private final long watts;

    Processor(String name, long watts, String socket) {
        this.name = name;
        this.watts = watts;
        this.socket = socket;
    }

    public String name() { return name; }

    public String kind() { return "processor"; }

    public long watts() { return watts; }

    public String refusal(Computer computer) {
        if (!computer.socket().equals(socket)) return "socket";
        return computer.countOf("processor") >= 1 ? "full" : "";
    }
}

class Memory implements Part {
    private final String name;
    private final long watts;

    Memory(String name, long watts) {
        this.name = name;
        this.watts = watts;
    }

    public String name() { return name; }

    public String kind() { return "memory"; }

    public long watts() { return watts; }

    public String refusal(Computer computer) {
        return computer.countOf("memory") >= computer.slots() ? "full" : "";
    }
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
