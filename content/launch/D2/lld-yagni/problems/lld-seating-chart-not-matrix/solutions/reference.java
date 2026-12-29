import java.io.*;
import java.util.*;

class SeatingChart {
    private final int rows, places;
    private final Map<String, int[]> spots = new HashMap<>();
    private final Map<Integer, TreeMap<Integer, String>> taken = new HashMap<>();

    SeatingChart(int rows, int places) {
        this.rows = rows;
        this.places = places;
    }

    String seat(String name, int row, int place) {
        if (row > rows || place > places) return "outside";
        TreeMap<Integer, String> people = taken.computeIfAbsent(row, r -> new TreeMap<>());
        if (!people.getOrDefault(place, name).equals(name)) return "taken";
        leave(name);
        spots.put(name, new int[] {row, place});
        people.put(place, name);
        return "ok";
    }

    String placeOf(String name) {
        int[] spot = spots.get(name);
        return spot == null ? "none" : spot[0] + "-" + spot[1];
    }

    boolean leave(String name) {
        int[] spot = spots.remove(name);
        if (spot == null) return false;
        taken.get(spot[0]).remove(spot[1]);
        return true;
    }

    List<String> row(int row) {
        return taken.containsKey(row) ? new ArrayList<>(taken.get(row).values()) : new ArrayList<>();
    }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, SeatingChart> halls = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next(), id = in.next();
            SeatingChart hall = halls.get(id);
            switch (command) {
                case "hall" -> halls.put(id, new SeatingChart(in.nextInt(), in.nextInt()));
                case "seat" -> out.append(hall.seat(in.next(), in.nextInt(), in.nextInt())).append('\n');
                case "where" -> out.append(hall.placeOf(in.next())).append('\n');
                case "leave" -> out.append(hall.leave(in.next()) ? "yes\n" : "no\n");
                default -> {
                    List<String> names = hall.row(in.nextInt());
                    out.append(names.isEmpty() ? "-" : String.join(" ", names)).append('\n');
                    names.clear();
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
