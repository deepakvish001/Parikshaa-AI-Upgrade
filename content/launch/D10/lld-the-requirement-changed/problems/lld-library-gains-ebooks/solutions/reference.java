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

class PaperLoan implements Loan {
    private final int due;
    private boolean back = false;

    PaperLoan(int due) { this.due = due; }

    public int due() { return due; }

    public boolean isOpen(int day) { return !back; }

    public int giveBack(int day) {
        back = true;
        return 2 * Math.max(0, day - due);
    }
}

class EbookLoan implements Loan {
    private final int due;
    private boolean back = false;

    EbookLoan(int due) { this.due = due; }

    public int due() { return due; }

    public boolean isOpen(int day) { return !back && day <= due; }

    public int giveBack(int day) {
        back = true;
        return 0;
    }
}

class PaperBook implements Item {
    private final String title;
    private final int copies;
    private final List<Loan> out = new ArrayList<>();

    PaperBook(String title, int copies) {
        this.title = title;
        this.copies = copies;
    }

    public String title() { return title; }

    public Loan lend(int day) {
        out.removeIf(loan -> !loan.isOpen(day));
        if (out.size() >= copies) return null;
        Loan loan = new PaperLoan(day + 14);
        out.add(loan);
        return loan;
    }
}

class Ebook implements Item {
    private final String title;
    private final int seats;
    private int left;
    private final List<Loan> readers = new ArrayList<>();

    Ebook(String title, int seats, int total) {
        this.title = title;
        this.seats = seats;
        this.left = total;
    }

    public String title() { return title; }

    public Loan lend(int day) {
        readers.removeIf(loan -> !loan.isOpen(day));
        if (readers.size() >= seats || left == 0) return null;
        left--;
        Loan loan = new EbookLoan(day + 7);
        readers.add(loan);
        return loan;
    }
}

class Library {
    private static class Held {
        final String title;
        final Loan loan;

        Held(String title, Loan loan) {
            this.title = title;
            this.loan = loan;
        }
    }

    private final int limit;
    private final Map<String, Item> items = new HashMap<>();
    private final Map<String, List<Held>> held = new HashMap<>();

    Library(int limit) { this.limit = limit; }

    boolean addItem(Item item) { return items.putIfAbsent(item.title(), item) == null; }

    private List<Held> open(String member, int day) {
        List<Held> mine = held.computeIfAbsent(member, m -> new ArrayList<>());
        mine.removeIf(h -> !h.loan.isOpen(day));
        return mine;
    }

    String lend(String member, String title, int day) {
        if (!items.containsKey(title)) return "unknown";
        List<Held> mine = open(member, day);
        for (Held h : mine) if (h.title.equals(title)) return "has";
        if (mine.size() >= limit) return "limit";
        for (Held h : mine) if (h.loan.due() < day) return "late";
        Loan loan = items.get(title).lend(day);
        if (loan == null) return "none";
        mine.add(new Held(title, loan));
        return "ok";
    }

    int giveBack(String member, String title, int day) {
        for (Held h : open(member, day)) if (h.title.equals(title)) return h.loan.giveBack(day);
        return -1;
    }

    List<String> loans(String member, int day) {
        List<String> answer = new ArrayList<>();
        for (Held h : open(member, day)) answer.add(h.title + ":" + h.loan.due());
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
