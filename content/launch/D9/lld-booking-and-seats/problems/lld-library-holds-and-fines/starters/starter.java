import java.io.*;
import java.util.*;

interface FinePolicy {
    int fine(int daysLate);
}

class DailyFine implements FinePolicy {
    DailyFine(int perDay, int cap) {} // TODO

    public int fine(int daysLate) { return 0; }
}

class Library {
    Library(FinePolicy policy, int loanDays, int limit) {}

    void addCopies(String title, int count) {}

    String borrow(String member, String title, int day) { return ""; }

    int hold(String member, String title) { return 0; }

    int giveBack(String member, String title, int day) { return 0; }

    boolean dropHold(String member, String title) { return false; }

    int pay(String member, int amount) { return 0; }

    List<String> waiting(String title) { return new ArrayList<>(); }

    List<String> kept(String title) { return new ArrayList<>(); }
}

// ---- The program around your classes. ----
class LumpFine implements FinePolicy {
    private final int amount;

    LumpFine(int amount) { this.amount = amount; }

    public int fine(int daysLate) { return amount; }
}

public class Main {
    static String show(List<String> members) {
        String text = members.isEmpty() ? "-" : String.join(" ", members);
        members.clear();
        return text;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Library> libraries = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), key = in.next();
            Library lib = libraries.get(key);
            switch (name) {
                case "open" -> {
                    int loanDays = in.nextInt(), limit = in.nextInt();
                    boolean daily = in.next().equals("daily");
                    FinePolicy policy = daily ? new DailyFine(in.nextInt(), in.nextInt()) : new LumpFine(in.nextInt());
                    libraries.put(key, new Library(policy, loanDays, limit));
                    continue;
                }
                case "copies" -> {
                    lib.addCopies(in.next(), in.nextInt());
                    continue;
                }
                case "borrow" -> out.append(lib.borrow(in.next(), in.next(), in.nextInt()));
                case "back" -> out.append(lib.giveBack(in.next(), in.next(), in.nextInt()));
                case "hold" -> out.append(lib.hold(in.next(), in.next()));
                case "drop" -> out.append(lib.dropHold(in.next(), in.next()) ? "yes" : "no");
                case "pay" -> out.append(lib.pay(in.next(), in.nextInt()));
                case "line" -> out.append(show(lib.waiting(in.next())));
                default -> out.append(show(lib.kept(in.next())));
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
