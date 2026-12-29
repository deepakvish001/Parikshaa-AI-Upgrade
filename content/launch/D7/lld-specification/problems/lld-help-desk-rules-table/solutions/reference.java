import java.io.*;
import java.util.*;

class Ticket {
    private final Map<String, Integer> fields;

    Ticket(Map<String, Integer> fields) { this.fields = fields; }

    boolean has(String field) { return fields.containsKey(field); }

    int get(String field) { return fields.get(field); }
}

interface Operator {
    boolean holds(int value, int number);
}

class Condition {
    private final String field;
    private final Operator operator;
    private final int number;

    Condition(String field, Operator operator, int number) {
        this.field = field;
        this.operator = operator;
        this.number = number;
    }

    boolean holdsFor(Ticket ticket) {
        return ticket.has(field) && operator.holds(ticket.get(field), number);
    }
}

class LoadedRule {
    final String name, person;
    final int priority;
    private final List<Condition> conditions;

    LoadedRule(String name, int priority, String person, List<Condition> conditions) {
        this.name = name;
        this.priority = priority;
        this.person = person;
        this.conditions = conditions;
    }

    boolean fits(Ticket ticket) {
        return conditions.stream().allMatch(condition -> condition.holdsFor(ticket));
    }
}

class RuleTable {
    private final Map<String, Operator> operators = new HashMap<>();
    private final List<LoadedRule> rules = new ArrayList<>(); // highest priority first, then as loaded

    void addOperator(String word, Operator operator) { operators.put(word, operator); }

    String load(String text) {
        String[] words = text.split(" ");
        List<Condition> conditions = new ArrayList<>();
        for (int i = 3; i < words.length; i += 3) {
            Operator operator = operators.get(words[i + 1]);
            if (operator == null) return "refused";
            conditions.add(new Condition(words[i], operator, Integer.parseInt(words[i + 2])));
        }
        LoadedRule rule = new LoadedRule(words[0], Integer.parseInt(words[1]), words[2], conditions);
        boolean replaced = rules.removeIf(old -> old.name.equals(rule.name));
        int at = 0;
        while (at < rules.size() && rules.get(at).priority >= rule.priority) at++;
        rules.add(at, rule);
        return replaced ? "replaced" : "added";
    }

    String decide(Ticket ticket) {
        for (LoadedRule rule : rules) if (rule.fits(ticket)) return rule.person;
        return "nobody";
    }
}

// ---- The program around your classes. ----
class Kind implements Operator {
    private final String kind;

    Kind(String kind) { this.kind = kind; }

    public boolean holds(int value, int number) {
        return switch (kind) {
            case "atleast" -> value >= number;
            case "atmost" -> value <= number;
            case "equal" -> value == number;
            default -> value % number == 0;
        };
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder out = new StringBuilder();
        RuleTable a = new RuleTable(), b = new RuleTable(), table = a;
        for (int q = Integer.parseInt(in.readLine().trim()); q > 0; q--) {
            String row = in.readLine().trim();
            String[] w = row.split(" ");
            switch (w[0]) {
                case "use" -> table = w[1].equals("a") ? a : b;
                case "op" -> table.addOperator(w[1], new Kind(w[2]));
                case "load" -> out.append(table.load(row.substring(5))).append('\n');
                default -> {
                    Map<String, Integer> fields = new HashMap<>();
                    for (int i = 1; i < w.length; i += 2) fields.put(w[i], Integer.parseInt(w[i + 1]));
                    out.append(table.decide(new Ticket(fields))).append('\n');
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
