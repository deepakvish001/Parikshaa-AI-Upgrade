import java.io.*;
import java.util.*;

class Book {
    private final Map<String, Integer> dues = new LinkedHashMap<>();
    private int lastRoll = 0, lastReceipt = 0;

    int enrol(String name, int fee) {
        if (has(name)) return 0;
        dues.put(name, fee);
        return ++lastRoll;
    }

    boolean has(String name) { return dues.containsKey(name); }

    void remove(String name) { dues.remove(name); }

    int due(String name) { return dues.getOrDefault(name, 0); }

    void lowerDue(String name, int amount) { dues.put(name, due(name) - amount); }

    int nextReceipt() { return ++lastReceipt; }

    List<String> owing() {
        List<String> names = new ArrayList<>();
        for (String name : dues.keySet()) if (due(name) > 0) names.add(name);
        return names;
    }
}

class Admissions {
    private final Book book;
    private final int fee;

    Admissions(Book book, int fee) {
        this.book = book;
        this.fee = fee;
    }

    int admit(String name) { return book.enrol(name, fee); }
}

class FeeDesk {
    private final Book book;
    private int taken = 0;

    FeeDesk(Book book) { this.book = book; }

    int pay(String name, int amount) {
        if (amount > book.due(name)) return 0;
        book.lowerDue(name, amount);
        taken += amount;
        return book.nextReceipt();
    }

    int taken() { return taken; }
}

class Report {
    private final Book book;

    Report(Book book) { this.book = book; }

    List<String> owing() { return book.owing(); }

    int totalDue() {
        int sum = 0;
        for (String name : owing()) sum += book.due(name);
        return sum;
    }
}

class School {
    private final Book book = new Book();
    private final Report report = new Report(book);
    private final Map<Integer, FeeDesk> desks = new HashMap<>();
    private final Admissions admissions;

    School(int fee) { admissions = new Admissions(book, fee); }

    Book book() { return book; }

    Admissions admissions() { return admissions; }

    FeeDesk feeDesk(int number) { return desks.computeIfAbsent(number, n -> new FeeDesk(book)); }

    Report report() { return report; }

    int transfer(String name, School other) {
        if (!book.has(name) || book.due(name) > 0 || other.book.has(name)) return 0;
        book.remove(name);
        return other.admissions.admit(name);
    }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, School> schools = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), s = in.next();
            if (name.equals("school")) {
                schools.put(s, new School(in.nextInt()));
                continue;
            }
            School school = schools.get(s);
            switch (name) {
                case "admit" -> out.append(school.admissions().admit(in.next()));
                case "pay" -> out.append(school.feeDesk(in.nextInt()).pay(in.next(), in.nextInt()));
                case "visitor" -> out.append(new FeeDesk(school.book()).pay(in.next(), in.nextInt()));
                case "taken" -> out.append(school.feeDesk(in.nextInt()).taken());
                case "owing" -> {
                    List<String> names = school.report().owing();
                    out.append(names.isEmpty() ? "-" : String.join(" ", names));
                }
                case "total" -> out.append(school.report().totalDue());
                default -> out.append(school.transfer(in.next(), schools.get(in.next())));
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
