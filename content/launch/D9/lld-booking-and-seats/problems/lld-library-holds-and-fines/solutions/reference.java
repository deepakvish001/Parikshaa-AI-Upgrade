import java.io.*;
import java.util.*;

interface FinePolicy {
    int fine(int daysLate);
}

class DailyFine implements FinePolicy {
    private final int perDay, cap;

    DailyFine(int perDay, int cap) {
        this.perDay = perDay;
        this.cap = cap;
    }

    public int fine(int daysLate) { return Math.min(cap, perDay * daysLate); }
}

class Title {
    private int shelf = 0;
    private final List<String> kept = new ArrayList<>(), line = new ArrayList<>();

    void arrive() {
        if (line.isEmpty()) shelf++;
        else kept.add(line.remove(0));
    }

    boolean giveTo(String member) {
        if (kept.remove(member)) return true;
        if (shelf == 0) return false;
        shelf--;
        return true;
    }

    int join(String member) {
        if (shelf > 0 || kept.contains(member) || line.contains(member)) return 0;
        line.add(member);
        return line.size();
    }

    boolean leave(String member) {
        if (!kept.remove(member)) return line.remove(member);
        arrive();
        return true;
    }

    List<String> waiting() { return new ArrayList<>(line); }

    List<String> kept() { return new ArrayList<>(kept); }
}

class Library {
    private final FinePolicy policy;
    private final int loanDays, limit;
    private final Map<String, Title> titles = new HashMap<>();
    private final Map<String, Map<String, Integer>> loans = new HashMap<>();
    private final Map<String, Integer> debts = new HashMap<>();

    Library(FinePolicy policy, int loanDays, int limit) {
        this.policy = policy;
        this.loanDays = loanDays;
        this.limit = limit;
    }

    private Map<String, Integer> loansOf(String member) {
        return loans.computeIfAbsent(member, m -> new HashMap<>());
    }

    void addCopies(String title, int count) {
        Title t = titles.computeIfAbsent(title, x -> new Title());
        for (int i = 0; i < count; i++) t.arrive();
    }

    String borrow(String member, String title, int day) {
        Map<String, Integer> mine = loansOf(member);
        if (!titles.containsKey(title)) return "unknown";
        if (mine.containsKey(title)) return "has";
        if (debts.getOrDefault(member, 0) > 0) return "owes";
        if (mine.size() >= limit) return "limit";
        if (!titles.get(title).giveTo(member)) return "none";
        mine.put(title, day + loanDays);
        return "ok";
    }

    int hold(String member, String title) {
        if (!titles.containsKey(title) || loansOf(member).containsKey(title)) return 0;
        return titles.get(title).join(member);
    }

    int giveBack(String member, String title, int day) {
        Integer due = loansOf(member).remove(title);
        if (due == null) return -1;
        titles.get(title).arrive();
        int fine = day > due ? policy.fine(day - due) : 0;
        debts.merge(member, fine, Integer::sum);
        return fine;
    }

    boolean dropHold(String member, String title) {
        return titles.containsKey(title) && titles.get(title).leave(member);
    }

    int pay(String member, int amount) {
        int left = Math.max(0, debts.getOrDefault(member, 0) - amount);
        debts.put(member, left);
        return left;
    }

    List<String> waiting(String title) {
        return titles.containsKey(title) ? titles.get(title).waiting() : new ArrayList<>();
    }

    List<String> kept(String title) {
        return titles.containsKey(title) ? titles.get(title).kept() : new ArrayList<>();
    }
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
