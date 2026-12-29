import java.io.*;
import java.util.*;

interface Loan {
    int due();

    boolean isOpen(int day);

    int giveBack(int day);
}

interface Item {
    String title();

    Loan lend(int day);
}

class PaperBook implements Item {
    private final String title;
    int copies;

    PaperBook(String title, int copies) {
        this.title = title;
        this.copies = copies;
    }

    public String title() { return title; }
    public Loan lend(int day) { return null; } // TODO: new, today the library does this
}

class Ebook implements Item {
    private final String title;

    Ebook(String title, int seats, int total) { this.title = title; } // new

    public String title() { return title; }
    public Loan lend(int day) { return null; } // new
}

// Today: every item is a paper book, and the library counts its copies.
class Library {
    private final int limit;
    private final Map<String, PaperBook> books = new HashMap<>();
    private final Map<String, Map<String, Integer>> dueDays = new HashMap<>(); // member -> title -> due day

    Library(int limit) { this.limit = limit; }

    boolean addItem(Item item) {
        if (books.containsKey(item.title()) || !(item instanceof PaperBook)) return false;
        books.put(item.title(), (PaperBook) item);
        return true;
    }

    String lend(String member, String title, int day) {
        if (!books.containsKey(title)) return "unknown";
        if (!dueDays.containsKey(member)) dueDays.put(member, new LinkedHashMap<>());
        Map<String, Integer> mine = dueDays.get(member);
        if (mine.containsKey(title)) return "has";
        if (mine.size() >= limit) return "limit";
        for (int due : mine.values()) if (due < day) return "late";
        if (books.get(title).copies == 0) return "none";
        books.get(title).copies--;
        mine.put(title, day + 14);
        return "ok";
    }

    int giveBack(String member, String title, int day) {
        if (!dueDays.containsKey(member) || !dueDays.get(member).containsKey(title)) return -1;
        int due = dueDays.get(member).remove(title);
        books.get(title).copies++;
        return day > due ? 2 * (day - due) : 0;
    }

    List<String> loans(String member, int day) {
        List<String> answer = new ArrayList<>();
        if (!dueDays.containsKey(member)) return answer;
        for (Map.Entry<String, Integer> e : dueDays.get(member).entrySet()) answer.add(e.getKey() + ":" + e.getValue());
        return answer;
    }
}

// ---- The program around your classes. ----
class GameLoan implements Loan {
    private final int due;
    boolean out = true;

    GameLoan(int due) { this.due = due; }

    public int due() { return due; }

    public boolean isOpen(int day) { return out; }

    public int giveBack(int day) {
        out = false;
        return day > due ? 10 : 0;
    }
}

class BoardGame implements Item {
    private final String title;
    private GameLoan loan = null;

    BoardGame(String title) { this.title = title; }

    public String title() { return title; }

    public Loan lend(int day) {
        if (loan != null && loan.out) return null;
        loan = new GameLoan(day + 3);
        return loan;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Library library = null;
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            if (name.equals("library")) {
                library = new Library(in.nextInt());
                continue;
            }
            String word = in.next(), line;
            switch (name) {
                case "lend": line = library.lend(word, in.next(), in.nextInt()); break;
                case "back": line = "" + library.giveBack(word, in.next(), in.nextInt()); break;
                case "loans":
                    List<String> loans = library.loans(word, in.nextInt());
                    line = loans.isEmpty() ? "-" : String.join(" ", loans);
                    break;
                case "paper": line = library.addItem(new PaperBook(word, in.nextInt())) ? "yes" : "no"; break;
                case "ebook": line = library.addItem(new Ebook(word, in.nextInt(), in.nextInt())) ? "yes" : "no"; break;
                default: line = library.addItem(new BoardGame(word)) ? "yes" : "no";
            }
            out.append(line).append('\n');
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
