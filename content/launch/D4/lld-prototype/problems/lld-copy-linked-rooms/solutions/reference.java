import java.io.*;
import java.util.*;

interface Part {
    String label();
    void rename(String name);
    List<Part> links();
    void link(Part part);
    Part blank();
}

class Room implements Part {
    private String name;
    private final List<Part> links = new ArrayList<>();

    Room(String name) { this.name = name; }

    public String label() { return name; }

    public void rename(String name) { this.name = name; }

    public List<Part> links() { return new ArrayList<>(links); }

    public void link(Part part) { links.add(part); }

    public Part blank() { return new Room(name); }
}

class Copier {
    private final Map<Part, Part> twins = new IdentityHashMap<>(); // old part -> its one copy

    Part copy(Part part) {
        Deque<Part> todo = new ArrayDeque<>(); // old parts whose links are not copied yet
        Part twin = twinOf(part, todo);
        while (!todo.isEmpty()) {
            Part old = todo.pop();
            for (Part other : old.links()) twins.get(old).link(twinOf(other, todo));
        }
        return twin;
    }

    private Part twinOf(Part part, Deque<Part> todo) {
        Part twin = twins.get(part);
        if (twin == null) {
            twin = part.blank();
            twins.put(part, twin);
            todo.push(part);
        }
        return twin;
    }
}

// ---- The program around your classes. ----
class Lift implements Part {
    private String name;
    private final int seats;
    private Part stop = null;

    Lift(String name, int seats) {
        this.name = name;
        this.seats = seats;
    }

    public String label() { return name + "/" + seats; }

    public void rename(String name) { this.name = name; }

    public List<Part> links() {
        List<Part> list = new ArrayList<>();
        if (stop != null) list.add(stop);
        return list;
    }

    public void link(Part part) { stop = part; }

    public Part blank() { return new Lift(name, seats); }
}

public class Main {
    static final List<Part> parts = new ArrayList<>();

    static Part at(int i) { return i <= parts.size() ? parts.get(i - 1) : null; }

    static String walk(Part start) {
        List<Part> order = new ArrayList<>(List.of(start));
        Map<Part, Integer> place = new IdentityHashMap<>();
        place.put(start, 1);
        StringBuilder line = new StringBuilder();
        for (int i = 0; i < order.size(); i++) {
            List<Part> to = order.get(i).links();
            line.append(i > 0 ? " " : "").append(order.get(i).label()).append(to.isEmpty() ? ":-" : ":");
            for (int j = 0; j < to.size(); j++) {
                if (!place.containsKey(to.get(j))) {
                    order.add(to.get(j));
                    place.put(to.get(j), order.size());
                }
                line.append(j > 0 ? "," : "").append(place.get(to.get(j)));
            }
            to.clear();
        }
        return line.append('\n').toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Copier[] copiers = {null, new Copier(), new Copier()};
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next();
            switch (command) {
                case "room" -> parts.add(new Room(in.next()));
                case "lift" -> parts.add(new Lift(in.next(), in.nextInt()));
                case "copier" -> copiers[in.nextInt()] = new Copier();
                case "walk" -> {
                    Part one = at(in.nextInt());
                    out.append(one == null ? "none\n" : walk(one));
                }
                case "rename" -> {
                    Part one = at(in.nextInt());
                    String name = in.next();
                    if (one == null) out.append("none\n");
                    else one.rename(name);
                }
                case "link", "same" -> {
                    Part one = at(in.nextInt()), two = at(in.nextInt());
                    if (one == null || two == null) out.append("none\n");
                    else if (command.equals("link")) one.link(two);
                    else out.append(one == two ? "yes\n" : "no\n");
                }
                default -> {
                    int a = in.nextInt(), b = in.nextInt();
                    Part one = at(command.equals("copy") ? b : a), found = null;
                    if (one != null && command.equals("copy")) found = copiers[a].copy(one);
                    else if (one != null && b <= one.links().size()) found = one.links().get(b - 1);
                    if (found == null) out.append("none\n");
                    else parts.add(found);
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
