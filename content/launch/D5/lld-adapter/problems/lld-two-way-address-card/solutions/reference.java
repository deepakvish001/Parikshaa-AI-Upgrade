import java.io.*;
import java.util.*;

interface OldAddress {
    String line1();

    String line2();

    void setLines(String line1, String line2);
}

interface NewAddress {
    String house();

    String street();

    String town();

    int pin();

    boolean change(String field, String value);
}

class TwoWayAddress implements OldAddress, NewAddress {
    private static final List<String> FIELDS = List.of("house", "street", "town", "pin");
    private final OldAddress card;

    TwoWayAddress(OldAddress card) { this.card = card; }

    public String line1() { return card.line1(); }

    public String line2() { return card.line2(); }

    public void setLines(String line1, String line2) { card.setLines(line1, line2); }

    /** House, street, town and pin as the card holds them now. */
    private String[] parts() {
        String first = card.line1(), second = card.line2();
        int comma = first.indexOf(','), dash = second.lastIndexOf('-');
        return new String[] {
            first.substring(0, comma), first.substring(comma + 1),
            second.substring(0, dash).toLowerCase(), second.substring(dash + 1)
        };
    }

    public String house() { return parts()[0]; }

    public String street() { return parts()[1]; }

    public String town() { return parts()[2]; }

    public int pin() { return Integer.parseInt(parts()[3]); }

    public boolean change(String field, String value) {
        int at = FIELDS.indexOf(field);
        if (at < 0 || field.equals("pin") && !value.matches("[1-9][0-9]{5}")) return false;
        String[] p = parts();
        p[at] = value;
        setLines(p[0] + "," + p[1], p[2].toUpperCase() + "-" + p[3]);
        return true;
    }
}

// ---- The program around your classes. ----
class PaperCard implements OldAddress {
    private String first, second;
    int writes = 0;

    PaperCard(String line1, String line2) { write(line1, line2); }

    void write(String line1, String line2) {
        first = line1;
        second = line2;
    }

    public String line1() { return first; }

    public String line2() { return second; }

    public void setLines(String line1, String line2) {
        write(line1, line2);
        writes++;
    }
}

public class Main {
    static String oldOffice(OldAddress a) { return a.line1() + " " + a.line2(); }

    static String newOffice(NewAddress a) {
        return a.house() + " " + a.street() + " " + a.town() + " " + a.pin();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, PaperCard> papers = new HashMap<>();
        Map<String, TwoWayAddress> cards = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), who = in.next();
            TwoWayAddress card = cards.get(who);
            switch (name) {
                case "card" -> {
                    papers.put(who, new PaperCard(in.next(), in.next()));
                    cards.put(who, new TwoWayAddress(papers.get(who)));
                }
                case "old" -> out.append(oldOffice(card)).append('\n');
                case "new" -> out.append(newOffice(card)).append('\n');
                case "change" -> out.append(card.change(in.next(), in.next()) ? "ok" : "refused").append('\n');
                case "lines" -> card.setLines(in.next(), in.next());
                case "paper" -> papers.get(who).write(in.next(), in.next());
                case "wrap" -> cards.put(who, new TwoWayAddress(card));
                default -> out.append(papers.get(who).writes).append('\n');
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
