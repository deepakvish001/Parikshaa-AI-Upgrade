import java.io.*;
import java.util.*;

interface Movable {
    boolean moveOn();

    String place();
}

class Parcel implements Movable {
    final List<String> route;
    int position = 0;
    boolean label = false, closed = false;

    Parcel(List<String> route) { this.route = route; }

    void stickLabel() { label = true; }

    boolean close() {
        closed = label;
        return closed;
    }

    void open() { closed = false; }

    public boolean moveOn() { return false; } // TODO

    public String place() { return route.get(position); }
}

class Desk {
    private final Map<String, Movable> items = new LinkedHashMap<>();
    private int moved = 0;

    boolean take(String name, Movable item) { return items.putIfAbsent(name, item) == null; }

    boolean send(String name) {
        if (items.get(name) instanceof Parcel) {
            Parcel parcel = (Parcel) items.get(name);
            if (parcel.label && parcel.closed && parcel.position + 1 < parcel.route.size()) {
                parcel.position++;
                moved++;
                return true;
            }
        }
        return false;
    }

    List<String> sendAll() {
        List<String> names = new ArrayList<>();
        for (String name : items.keySet()) {
            if (items.get(name) instanceof Parcel) {
                Parcel parcel = (Parcel) items.get(name);
                if (parcel.label && parcel.closed && parcel.position + 1 < parcel.route.size()) {
                    parcel.position++;
                    moved++;
                    names.add(name);
                }
            }
        }
        return names;
    }

    int moved() { return moved; }

    String where(String name) { return items.containsKey(name) ? items.get(name).place() : "unknown"; }
}

// ---- The program around your classes. ----
class Envelope implements Movable {
    private final List<String> route;
    private int told = 0;

    Envelope(List<String> route) { this.route = route; }

    public boolean moveOn() {
        told++;
        return told % 2 == 0 && told / 2 < route.size();
    }

    public String place() { return route.get(Math.min(told / 2, route.size() - 1)); }
}

public class Main {
    static String word(boolean answer) { return answer ? "yes" : "no"; }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder out = new StringBuilder();
        Desk desk = new Desk();
        Map<String, Parcel> parcels = new HashMap<>();
        Map<String, List<String>> routes = new HashMap<>();
        for (int q = Integer.parseInt(in.readLine().trim()); q > 0; q--) {
            String[] a = in.readLine().trim().split(" ");
            String id = a.length > 1 ? a[1] : "";
            switch (a[0]) {
                case "parcel" -> {
                    List<String> route = new ArrayList<>(Arrays.asList(a).subList(2, a.length));
                    Parcel parcel = new Parcel(route);
                    boolean taken = desk.take(id, parcel);
                    if (taken) {
                        parcels.put(id, parcel);
                        routes.put(id, route);
                    }
                    out.append(word(taken));
                }
                case "envelope" -> out.append(word(desk.take(id, new Envelope(Arrays.asList(a).subList(2, a.length)))));
                case "extend" -> { routes.get(id).add(a[2]); continue; }
                case "stick" -> { parcels.get(id).stickLabel(); continue; }
                case "open" -> { parcels.get(id).open(); continue; }
                case "close" -> out.append(word(parcels.get(id).close()));
                case "send" -> out.append(word(desk.send(id)));
                case "all" -> {
                    List<String> names = desk.sendAll();
                    out.append(names.isEmpty() ? "-" : String.join(" ", names));
                }
                case "moved" -> out.append(desk.moved());
                default -> out.append(desk.where(id));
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
