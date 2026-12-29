import java.io.*;
import java.util.*;

interface Exhibit {
    String name();

    long value();
}

class Museum {
    // TODO: a class of your own for a room may help
    boolean openRoom(String name, int places) { return false; }

    boolean show(Exhibit exhibit, String room, int lastDay) { return false; }

    boolean move(String exhibitName, String room) { return false; }

    long value(String room) { return 0; }

    List<Exhibit> endDay(int day) { return new ArrayList<>(); }

    List<Exhibit> closeRoom(String name) { return new ArrayList<>(); }
}

// ---- The program around your class. ----
class Piece implements Exhibit {
    private final String name;
    long price;

    Piece(String name, long price) {
        this.name = name;
        this.price = price;
    }

    public String name() { return name; }

    public long value() { return price; }
}

public class Main {
    private static final Map<String, Piece> pieces = new HashMap<>();

    private static String home(List<Exhibit> back) {
        List<String> names = new ArrayList<>();
        for (Exhibit e : back) names.add(pieces.get(e.name()) == e ? e.name() : "copy");
        return names.isEmpty() ? "-" : String.join(" ", names);
    }

    private static String yes(boolean answer) { return answer ? "yes" : "no"; }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Museum museum = new Museum();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), a = in.next(), line = null;
            Piece piece = pieces.get(a);
            switch (name) {
                case "piece" -> {
                    long price = in.nextLong();
                    if (piece != null) line = "taken";
                    else pieces.put(a, new Piece(a, price));
                }
                case "price" -> {
                    long price = in.nextLong();
                    if (piece == null) line = "unknown";
                    else piece.price = price;
                }
                case "open" -> line = yes(museum.openRoom(a, in.nextInt()));
                case "show" -> {
                    String room = in.next();
                    int last = in.nextInt();
                    line = piece == null ? "unknown" : yes(museum.show(piece, room, last));
                }
                case "move" -> line = yes(museum.move(a, in.next()));
                case "value" -> line = Long.toString(museum.value(a));
                case "day" -> line = home(museum.endDay(Integer.parseInt(a)));
                default -> line = home(museum.closeRoom(a));
            }
            if (line != null) out.append(line).append('\n');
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
