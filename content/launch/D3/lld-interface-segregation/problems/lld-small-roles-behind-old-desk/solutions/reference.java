import java.io.*;
import java.util.*;

/** The old wide interface. */
interface OldDesk {
    int stockOf(String item);

    int addStock(String item, int n);

    int sell(String item, int n);

    boolean exchange(String back, String out, int n);

    int clear(String item);
}

interface Counter {
    int count(String item);
}

interface Receiver {
    boolean receive(String item, int n);
}

interface Issuer {
    boolean issue(String item, int n);
}

class DeskAdapter implements OldDesk {
    private final Counter counter;
    private final Receiver receiver;
    private final Issuer issuer;

    DeskAdapter(Counter counter, Receiver receiver, Issuer issuer) {
        this.counter = counter;
        this.receiver = receiver;
        this.issuer = issuer;
    }

    public int stockOf(String item) { return counter.count(item); }

    public int addStock(String item, int n) { return receiver.receive(item, n) ? stockOf(item) : -1; }

    public int sell(String item, int n) { return issuer.issue(item, n) ? stockOf(item) : -1; }

    public boolean exchange(String back, String out, int n) {
        return issuer.issue(out, n) && receiver.receive(back, n);
    }

    public int clear(String item) {
        int there = stockOf(item);
        if (there > 0) issuer.issue(item, there);
        return there;
    }
}

class RefillClerk {
    private final Counter counter;
    private final Receiver receiver;
    private final int least;

    RefillClerk(Counter counter, Receiver receiver, int least) {
        this.counter = counter;
        this.receiver = receiver;
        this.least = least;
    }

    int refill(String item) {
        int missing = least - counter.count(item);
        return missing > 0 && receiver.receive(item, missing) ? missing : 0;
    }
}

// ---- The program around your classes. ----
class Shelf implements Counter, Receiver, Issuer {
    private final Map<String, Integer> pieces = new HashMap<>();
    private int room;

    Shelf(int room) { this.room = room; }

    public int count(String item) { return pieces.getOrDefault(item, 0); }

    public boolean receive(String item, int n) {
        if (n > room) return false;
        room -= n;
        pieces.merge(item, n, Integer::sum);
        return true;
    }

    public boolean issue(String item, int n) {
        if (n > count(item)) return false;
        room += n;
        pieces.merge(item, -n, Integer::sum);
        return true;
    }
}

class OnlyCounts implements Counter {
    private final Shelf shelf;

    OnlyCounts(Shelf shelf) { this.shelf = shelf; }

    public int count(String item) { return shelf.count(item); }
}

class NotedReceiver implements Receiver {
    private final Shelf shelf;
    private final List<String> diary;

    NotedReceiver(Shelf shelf, List<String> diary) {
        this.shelf = shelf;
        this.diary = diary;
    }

    public boolean receive(String item, int n) {
        return shelf.receive(item, n) && diary.add("in:" + item + ":" + n);
    }
}

class NotedIssuer implements Issuer {
    private final Shelf shelf;
    private final List<String> diary;

    NotedIssuer(Shelf shelf, List<String> diary) {
        this.shelf = shelf;
        this.diary = diary;
    }

    public boolean issue(String item, int n) {
        return shelf.issue(item, n) && diary.add("out:" + item + ":" + n);
    }
}

public class Main {
    static String word(boolean done) { return done ? "ok" : "no"; }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        List<String> diary = new ArrayList<>();
        Shelf shelf = null;
        OldDesk desk = null;
        RefillClerk clerk = null;
        for (int q = in.nextInt(); q > 0; q--) {
            String what = in.next();
            if (what.equals("shelf")) {
                shelf = new Shelf(in.nextInt());
                diary = new ArrayList<>();
                Counter counter = new OnlyCounts(shelf);
                Receiver receiver = new NotedReceiver(shelf, diary);
                desk = new DeskAdapter(counter, receiver, new NotedIssuer(shelf, diary));
                clerk = new RefillClerk(counter, receiver, in.nextInt());
                continue;
            }
            String answer = switch (what) {
                case "stockof" -> "" + desk.stockOf(in.next());
                case "add" -> "" + desk.addStock(in.next(), in.nextInt());
                case "sell" -> "" + desk.sell(in.next(), in.nextInt());
                case "exchange" -> word(desk.exchange(in.next(), in.next(), in.nextInt()));
                case "clear" -> "" + desk.clear(in.next());
                case "count" -> "" + shelf.count(in.next());
                case "receive" -> word(shelf.receive(in.next(), in.nextInt()));
                case "issue" -> word(shelf.issue(in.next(), in.nextInt()));
                case "refill" -> "" + clerk.refill(in.next());
                default -> diary.isEmpty() ? "-" : String.join(" ", diary);
            };
            if (what.equals("diary")) diary.clear();
            out.append(answer).append('\n');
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
