import java.io.*;
import java.util.*;

/** A bus that was placed again, and its new server. */
record Move(String bus, String server) {}

class Balancer {
    /** The hash of the statement: a position from 0 to size - 1. */
    static int spot(String text, int size) {
        long h = 0;
        for (char c : text.toCharArray()) {
            h += c;
            h = h * h * h % size;
        }
        return (int) h;
    }

    private record Stand(int place, String name) {}

    private final int size, points, extra;
    private final TreeSet<Stand> stands = new TreeSet<>(Comparator.comparingInt(Stand::place).thenComparing(Stand::name));
    private final Map<String, Integer> load = new HashMap<>();
    private final Map<String, String> server = new LinkedHashMap<>(); // bus -> server, the earliest placed first

    Balancer(int size, int points, int extra) {
        this.size = size;
        this.points = points;
        this.extra = extra;
    }

    void up(String name) {
        load.put(name, 0);
        for (int i = 1; i <= points; i++) stands.add(new Stand(spot(i + "#" + name, size), name));
    }

    /** The first server on this part of the circle with fewer buses than the cap, or null. */
    private String firstBelow(int cap, Set<Stand> part) {
        for (Stand stand : part) if (load.get(stand.name()) < cap) return stand.name();
        return null;
    }

    String connect(String bus) {
        if (server.containsKey(bus)) return server.get(bus);
        int share = (100 + extra) * (server.size() + 1);
        int whole = 100 * load.size();
        int cap = (share + whole - 1) / whole;
        String name = firstBelow(cap, stands.tailSet(new Stand(spot(bus, size), "")));
        if (name == null) name = firstBelow(cap, stands);
        server.put(bus, name);
        load.merge(name, 1, Integer::sum);
        return name;
    }

    void close(String bus) {
        String name = server.remove(bus);
        if (name != null) load.merge(name, -1, Integer::sum);
    }

    List<Move> down(String name) {
        stands.removeIf(stand -> stand.name().equals(name));
        load.remove(name);
        List<String> lost = new ArrayList<>();
        server.forEach((bus, at) -> {
            if (at.equals(name)) lost.add(bus);
        });
        lost.forEach(server::remove);
        List<Move> moves = new ArrayList<>();
        for (String bus : lost) moves.add(new Move(bus, connect(bus)));
        return moves;
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Balancer balancer = new Balancer(Integer.parseInt(s[0]), Integer.parseInt(s[1]), Integer.parseInt(s[2]));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            switch (w[0]) {
                case "up" -> balancer.up(w[1]);
                case "connect" -> out.append(w[1] + " " + balancer.connect(w[1]) + "\n");
                case "close" -> balancer.close(w[1]);
                default -> {
                    List<Move> moves = balancer.down(w[1]);
                    for (Move m : moves) out.append(m.bus() + " -> " + m.server() + "\n");
                    out.append("moved " + moves.size() + "\n");
                }
            }
        }
        System.out.print(out);
    }
}
