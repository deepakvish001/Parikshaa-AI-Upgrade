import java.io.*;
import java.util.*;

class RuleError extends RuntimeException {
    final int place;
    final String reason;

    RuleError(int place, String reason) {
        super(place + " " + reason);
        this.place = place;
        this.reason = reason;
    }
}

interface Helper {
    int inputs();

    long answer(List<Long> values);
}

interface Rule {
    long value(Map<String, Long> variables);
}

class Number implements Rule {
    private final long number;

    Number(long number) { this.number = number; }

    public long value(Map<String, Long> variables) { return number; }
}

class Variable implements Rule {
    private final String name;
    private final int place;

    Variable(String name, int place) {
        this.name = name;
        this.place = place;
    }

    public long value(Map<String, Long> variables) {
        Long found = variables.get(name);
        if (found == null) throw new RuleError(place, "variable");
        return found;
    }
}

class Call implements Rule {
    private final Helper helper;
    private final List<Rule> parts;

    Call(Helper helper, List<Rule> parts) {
        this.helper = helper;
        this.parts = parts;
    }

    public long value(Map<String, Long> variables) {
        List<Long> values = new ArrayList<>();
        for (Rule part : parts) values.add(part.value(variables));
        return helper.answer(values);
    }
}

class And implements Rule {
    private final Rule left, right;

    And(Rule left, Rule right) {
        this.left = left;
        this.right = right;
    }

    public long value(Map<String, Long> variables) {
        return left.value(variables) != 0 && right.value(variables) != 0 ? 1 : 0;
    }
}

class Or implements Rule {
    private final Rule left, right;

    Or(Rule left, Rule right) {
        this.left = left;
        this.right = right;
    }

    public long value(Map<String, Long> variables) {
        return left.value(variables) != 0 || right.value(variables) != 0 ? 1 : 0;
    }
}

class Sum implements Rule {
    private final String sign;
    private final Rule left, right;

    Sum(String sign, Rule left, Rule right) {
        this.sign = sign;
        this.left = left;
        this.right = right;
    }

    public long value(Map<String, Long> variables) {
        long a = left.value(variables), b = right.value(variables);
        return switch (sign) {
            case "+" -> a + b;
            case "-" -> a - b;
            case "<" -> a < b ? 1 : 0;
            case ">" -> a > b ? 1 : 0;
            default -> a == b ? 1 : 0;
        };
    }
}

class WordReader {
    private static final List<Set<String>> LEVELS =
        List.of(Set.of("or"), Set.of("and"), Set.of("<", ">", "="), Set.of("+", "-"));
    private final String[] words;
    private final Map<String, Helper> helpers;
    private int at = 0;

    WordReader(String[] words, Map<String, Helper> helpers) {
        this.words = words;
        this.helpers = helpers;
    }

    Rule whole() {
        Rule rule = level(0);
        if (at < words.length) throw unexpected();
        return rule;
    }

    private String peek() { return at < words.length ? words[at] : ""; }

    private RuleError unexpected() { return new RuleError(at + 1, "unexpected"); }

    private void expect(String word) {
        if (!peek().equals(word)) throw unexpected();
        at++;
    }

    private Rule level(int k) {
        if (k == LEVELS.size()) return piece();
        Rule rule = level(k + 1);
        while (LEVELS.get(k).contains(peek())) {
            String sign = words[at++];
            Rule right = level(k + 1);
            rule = switch (sign) {
                case "or" -> new Or(rule, right);
                case "and" -> new And(rule, right);
                default -> new Sum(sign, rule, right);
            };
        }
        return rule;
    }

    private Rule piece() {
        String word = peek();
        if (word.equals("(")) {
            at++;
            Rule rule = level(0);
            expect(")");
            return rule;
        }
        if (!word.matches("[a-z]+|[0-9]+") || word.equals("and") || word.equals("or")) throw unexpected();
        int place = ++at;
        if (Character.isDigit(word.charAt(0))) return new Number(Long.parseLong(word));
        return peek().equals("(") ? call(word, place) : new Variable(word, place);
    }

    private Rule call(String name, int place) {
        Helper helper = helpers.get(name);
        if (helper == null) throw new RuleError(place, "helper");
        List<Rule> parts = new ArrayList<>();
        expect("(");
        if (!peek().equals(")")) {
            parts.add(level(0));
            while (peek().equals(",")) {
                at++;
                parts.add(level(0));
            }
        }
        expect(")");
        if (parts.size() != helper.inputs()) throw new RuleError(place, "inputs");
        return new Call(helper, parts);
    }
}

class RuleBook {
    private final Map<String, Helper> helpers = new HashMap<>();

    void addHelper(String name, Helper helper) { helpers.put(name, helper); }

    Rule read(String text) { return new WordReader(text.split(" "), helpers).whole(); }
}

// ---- The program around your classes. ----
class Ready implements Helper {
    private final String kind;
    private long now = 0;

    Ready(String kind) { this.kind = kind; }

    public int inputs() { return List.of("tick", "twice", "max", "mid").indexOf(kind); }

    public long answer(List<Long> values) {
        List<Long> sorted = new ArrayList<>(values);
        Collections.sort(sorted);
        return switch (kind) {
            case "tick" -> ++now;
            case "twice" -> 2 * values.get(0);
            default -> sorted.get(1);
        };
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader input = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder out = new StringBuilder();
        Map<String, RuleBook> books = Map.of("a", new RuleBook(), "b", new RuleBook());
        Map<String, Rule> rules = new HashMap<>();
        Map<String, Long> variables = new HashMap<>();
        for (int q = Integer.parseInt(input.readLine().trim()); q > 0; q--) {
            String row = input.readLine().trim();
            String[] a = row.split(" ");
            try {
                switch (a[0]) {
                    case "helper" -> books.get(a[1]).addHelper(a[2], new Ready(a[3]));
                    case "set" -> variables.put(a[1], Long.parseLong(a[2]));
                    case "drop" -> variables.remove(a[1]);
                    case "rule" -> {
                        rules.put(a[1], books.get(a[2]).read(row.split(" ", 4)[3]));
                        out.append("ok\n");
                    }
                    default -> {
                        Rule rule = rules.get(a[1]);
                        out.append(rule == null ? "none" : "" + rule.value(variables)).append('\n');
                    }
                }
            } catch (RuleError error) {
                out.append(error.place + " " + error.reason + "\n");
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
