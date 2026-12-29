import java.io.*;
import java.util.*;

interface QuotaRule {
    boolean allows(int age, boolean woman);
}

interface Notice {
    void movedUp(int ticket, int seat);
}

class Train {
    Train(Notice notice) {} // TODO

    boolean addQuota(String name, int seats, int longest, QuotaRule rule) { return false; }

    int book(String quota, int age, boolean woman) { return 0; }

    boolean cancel(int ticket) { return false; }

    boolean makeChart() { return false; }

    String status(int ticket) { return ""; }

    List<Integer> seats() { return new ArrayList<>(); }
}

// ---- The program around your classes. ----
class All implements QuotaRule {
    public boolean allows(int age, boolean woman) { return true; }
}

class Women implements QuotaRule {
    public boolean allows(int age, boolean woman) { return woman; }
}

class FromAge implements QuotaRule {
    private final int least;

    FromAge(int least) { this.least = least; }

    public boolean allows(int age, boolean woman) { return age >= least; }
}

class Printer implements Notice {
    final StringBuilder out = new StringBuilder();

    public void movedUp(int ticket, int seat) {
        out.append("up ").append(ticket).append(' ').append(seat).append('\n');
    }
}

public class Main {
    static String word(boolean ok) { return ok ? "yes" : "no"; }

    static QuotaRule rule(In in) throws IOException {
        String kind = in.next();
        if (kind.equals("all")) return new All();
        return kind.equals("women") ? new Women() : new FromAge(in.nextInt());
    }

    static String joined(List<Integer> row) {
        StringBuilder text = new StringBuilder();
        for (int ticket : row) text.append(text.length() == 0 ? "" : " ").append(ticket);
        row.clear();
        return text.length() == 0 ? "-" : text.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        Printer printer = new Printer();
        Train train = new Train(printer);
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            String said = switch (name) {
                case "quota" -> word(train.addQuota(in.next(), in.nextInt(), in.nextInt(), rule(in)));
                case "book" -> "" + train.book(in.next(), in.nextInt(), in.next().equals("w"));
                case "cancel" -> word(train.cancel(in.nextInt()));
                case "chart" -> word(train.makeChart());
                case "status" -> train.status(in.nextInt());
                default -> joined(train.seats());
            };
            printer.out.append(said).append('\n');
        }
        System.out.print(printer.out);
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
