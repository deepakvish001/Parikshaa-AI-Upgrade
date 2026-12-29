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
    TwoWayAddress(OldAddress card) {} // TODO

    public String line1() { return ""; }

    public String line2() { return ""; }

    public void setLines(String line1, String line2) {}

    public String house() { return ""; }

    public String street() { return ""; }

    public String town() { return ""; }

    public int pin() { return 0; }

    public boolean change(String field, String value) { return false; }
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
