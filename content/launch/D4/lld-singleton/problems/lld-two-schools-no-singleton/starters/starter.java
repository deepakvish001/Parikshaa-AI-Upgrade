import java.io.*;
import java.util.*;

class Book {
    private static Book one;
    private final Map<String, Integer> dues = new LinkedHashMap<>();
    private int lastRoll = 0, lastReceipt = 0;

    static Book getInstance() {
        if (one == null) one = new Book();
        return one;
    }

    int enrol(String name, int fee) {
        if (dues.containsKey(name)) return 0;
        dues.put(name, fee);
        return ++lastRoll;
    }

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
    private final int fee;

    Admissions(Book book, int fee) { this.fee = fee; } // TODO: the book is not used yet

    int admit(String name) { return Book.getInstance().enrol(name, fee); }
}

class FeeDesk {
    private int taken = 0;

    FeeDesk(Book book) {}

    int pay(String name, int amount) {
        if (amount > Book.getInstance().due(name)) return 0;
        Book.getInstance().lowerDue(name, amount);
        taken += amount;
        return Book.getInstance().nextReceipt();
    }

    int taken() { return taken; }
}

class Report {
    Report(Book book) {}

    List<String> owing() { return Book.getInstance().owing(); }

    int totalDue() {
        int sum = 0;
        for (String name : owing()) sum += Book.getInstance().due(name);
        return sum;
    }
}

class School {
    private final int fee;

    School(int fee) { this.fee = fee; }

    Book book() { return Book.getInstance(); }

    Admissions admissions() { return new Admissions(book(), fee); }

    FeeDesk feeDesk(int number) { return new FeeDesk(book()); }

    Report report() { return new Report(book()); }

    int transfer(String name, School other) { return 0; }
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
