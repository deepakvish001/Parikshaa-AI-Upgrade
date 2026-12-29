import java.io.*;
import java.util.*;

interface Rule {
    int work(FactBook book);
}

class FactBook {
    private final Map<String, Integer> given = new HashMap<>();
    private final Map<String, Integer> known = new HashMap<>();
    private final Map<String, Rule> rules = new HashMap<>();
    private final Map<String, Set<String>> uses = new HashMap<>();  // what a fact used in its last working
    private final Map<String, Set<String>> users = new HashMap<>(); // the defined facts that used a fact
    private final Deque<String> working = new ArrayDeque<>();

    void give(String name, int value) {
        if (given.getOrDefault(name, 0) == value) return;
        given.put(name, value);
        dropUsers(name);
    }

    void define(String name, Rule rule) {
        rules.put(name, rule);
        uses.put(name, new HashSet<>());
    }

    int get(String name) {
        if (!working.isEmpty()) {
            uses.get(working.peek()).add(name);
            users.computeIfAbsent(name, key -> new HashSet<>()).add(working.peek());
        }
        Rule rule = rules.get(name);
        if (rule == null) return given.getOrDefault(name, 0);
        if (!known.containsKey(name)) {
            working.push(name);
            int value = rule.work(this);
            working.pop();
            known.put(name, value);
        }
        return known.get(name);
    }

    private void dropUsers(String name) {
        for (String user : new ArrayList<>(users.getOrDefault(name, Set.of())))
            if (known.containsKey(user)) drop(user);
    }

    private void drop(String name) {
        known.remove(name);
        for (String used : uses.get(name)) users.get(used).remove(name);
        uses.get(name).clear();
        dropUsers(name);
    }
}

class AllTrue implements Rule {
    private final List<String> names;

    AllTrue(List<String> names) { this.names = List.copyOf(names); }

    public int work(FactBook book) {
        for (String name : names) if (book.get(name) == 0) return 0;
        return 1;
    }
}

// ---- The program around your classes. ----
public class Main {
    static Rule read(In in, String word) throws IOException {
        if (word.equals("alltrue") || word.equals("sum")) {
            List<String> names = new ArrayList<>();
            for (int k = in.nextInt(); k > 0; k--) names.add(in.next());
            if (word.equals("alltrue")) return new AllTrue(names);
            return book -> {
                int sum = 0;
                for (String name : names) sum += book.get(name);
                return Math.min(1000000, sum);
            };
        }
        String f = in.next(), x = in.next();
        if (word.equals("least")) return book -> book.get(f) >= Integer.parseInt(x) ? 1 : 0;
        String y = in.next();
        return book -> book.get(book.get(f) != 0 ? x : y);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        List<String> notes = new ArrayList<>();
        FactBook a = new FactBook(), b = new FactBook(), now = a;
        for (int q = in.nextInt(); q > 0; q--) {
            String word = in.next(), name = in.next();
            switch (word) {
                case "use" -> now = name.equals("a") ? a : b;
                case "give" -> now.give(name, in.nextInt());
                case "get" -> {
                    notes.clear();
                    out.append(now.get(name)).append(' ');
                    out.append(notes.isEmpty() ? "-" : String.join(" ", notes)).append('\n');
                }
                default -> {
                    Rule rule = read(in, word);
                    now.define(name, book -> {
                        notes.add(name);
                        return rule.work(book);
                    });
                }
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
