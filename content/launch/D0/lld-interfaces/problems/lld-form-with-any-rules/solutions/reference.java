import java.io.*;
import java.util.*;

interface Validator {
    String problem(String text);
}

class MinLength implements Validator {
    private final int least;

    MinLength(int least) { this.least = least; }

    public String problem(String text) { return text.length() < least ? "short" : ""; }
}

class OnlyDigits implements Validator {
    public String problem(String text) {
        for (char letter : text.toCharArray()) if (letter < '0' || letter > '9') return "not-digits";
        return "";
    }
}

class OneOf implements Validator {
    private final List<String> words;

    OneOf(List<String> words) { this.words = new ArrayList<>(words); }

    public String problem(String text) { return words.contains(text) ? "" : "not-listed"; }
}

class Form {
    private static class Rule {
        private final String field;
        private final Validator validator;

        Rule(String field, Validator validator) {
            this.field = field;
            this.validator = validator;
        }
    }

    private final List<Rule> rules = new ArrayList<>();

    void addRule(String field, Validator validator) { rules.add(new Rule(field, validator)); }

    List<String> check(Map<String, String> values) {
        List<String> found = new ArrayList<>();
        for (Rule rule : rules) {
            String problem = rule.validator.problem(values.getOrDefault(rule.field, ""));
            if (!problem.isEmpty()) found.add(rule.field + ":" + problem);
        }
        return found;
    }
}

// ---- The program around your classes. ----
class Fresh implements Validator {
    private final Set<String> seen = new HashSet<>();

    public String problem(String text) { return seen.add(text) ? "" : "used"; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Form form = new Form();
        Fresh fresh = new Fresh();
        Map<String, String> values = new HashMap<>();
        List<String> words = new ArrayList<>();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "new" -> form = new Form();
                case "min" -> form.addRule(in.next(), new MinLength(in.nextInt()));
                case "digits" -> form.addRule(in.next(), new OnlyDigits());
                case "oneof" -> {
                    String field = in.next();
                    words = new ArrayList<>();
                    for (int k = in.nextInt(); k > 0; k--) words.add(in.next());
                    form.addRule(field, new OneOf(words));
                }
                case "extra" -> words.add(in.next());
                case "fresh" -> form.addRule(in.next(), fresh);
                case "set" -> values.put(in.next(), in.next());
                case "clear" -> values.clear();
                default -> {
                    String line = String.join(" ", form.check(values));
                    out.append(line.isEmpty() ? "-" : line).append('\n');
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
