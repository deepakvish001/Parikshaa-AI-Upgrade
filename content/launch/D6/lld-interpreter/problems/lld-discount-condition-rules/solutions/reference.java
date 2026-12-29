import java.io.*;
import java.util.*;

class Order {
    final Map<String, Long> amounts = new HashMap<>();
    final Set<String> marks = new HashSet<>();

    long amount(String name) { return amounts.getOrDefault(name, 0L); }

    boolean has(String mark) { return marks.contains(mark); }
}

interface Condition {
    boolean holds(Order order);
}

class Above implements Condition {
    private final String name;
    private final long limit;

    Above(String name, long limit) {
        this.name = name;
        this.limit = limit;
    }

    public boolean holds(Order order) { return order.amount(name) > limit; }
}

class Below implements Condition {
    private final String name;
    private final long limit;

    Below(String name, long limit) {
        this.name = name;
        this.limit = limit;
    }

    public boolean holds(Order order) { return order.amount(name) < limit; }
}

class Marked implements Condition {
    private final String mark;

    Marked(String mark) { this.mark = mark; }

    public boolean holds(Order order) { return order.has(mark); }
}

class Both implements Condition {
    private final Condition first, second;

    Both(Condition first, Condition second) {
        this.first = first;
        this.second = second;
    }

    public boolean holds(Order order) { return first.holds(order) && second.holds(order); }
}

class ConditionReader {
    Condition read(String text) {
        Condition whole = null;
        for (String part : text.split(" and ")) {
            Condition next = part(part.split(" "));
            whole = whole == null ? next : new Both(whole, next);
        }
        return whole;
    }

    private Condition part(String[] words) {
        if (words.length == 1) return new Marked(words[0]);
        long limit = Long.parseLong(words[2]);
        return words[1].equals(">") ? new Above(words[0], limit) : new Below(words[0], limit);
    }
}

// ---- The program around your classes. ----
class Every implements Condition {
    static int asked = 0;
    private final long step;

    Every(long step) { this.step = step; }

    public boolean holds(Order order) {
        asked++;
        return order.amount("total") % step == 0;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader input = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder out = new StringBuilder();
        Order order = new Order();
        Map<String, Condition> rules = new HashMap<>();
        for (int q = Integer.parseInt(input.readLine().trim()); q > 0; q--) {
            String row = input.readLine().trim();
            String[] a = row.split(" ");
            switch (a[0]) {
                case "rule" -> rules.put(a[1], new ConditionReader().read(row.split(" ", 3)[2]));
                case "every" -> rules.put(a[1], new Every(Long.parseLong(a[2])));
                case "both" -> rules.put(a[1], new Both(rules.get(a[2]), rules.get(a[3])));
                case "set" -> order.amounts.put(a[1], Long.parseLong(a[2]));
                case "mark" -> order.marks.add(a[1]);
                case "unmark" -> order.marks.remove(a[1]);
                case "new" -> order = new Order();
                case "check" -> out.append(rules.get(a[1]).holds(order) ? "yes\n" : "no\n");
                default -> out.append(Every.asked).append('\n');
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
