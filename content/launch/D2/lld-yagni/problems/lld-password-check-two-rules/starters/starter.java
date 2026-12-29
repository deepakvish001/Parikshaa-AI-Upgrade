import java.io.*;
import java.util.*;

interface PasswordTest {
    boolean passes(String password);
}

class PasswordRule {
    final String name;
    final int priority;
    final PasswordTest test;

    PasswordRule(String name, int priority, PasswordTest test) {
        this.name = name;
        this.priority = priority;
        this.test = test;
    }
}

class RuleEngine {
    // Every rule by its name, for all the checkers.
    private static final Map<String, PasswordRule> RULES = new HashMap<>();

    void register(PasswordRule rule) { RULES.put(rule.name, rule); }

    String firstFailure(String password) {
        List<PasswordRule> sorted = new ArrayList<>(RULES.values());
        sorted.sort((a, b) -> a.priority - b.priority);
        for (PasswordRule rule : sorted) {
            if (!rule.test.passes(password)) return rule.name;
        }
        return null;
    }
}

class PasswordChecker {
    // TODO: name every problem, and let each checker have its own least
    private final RuleEngine engine = new RuleEngine();

    PasswordChecker(int least) {
        engine.register(new PasswordRule("short", 1, p -> p.length() >= least));
        engine.register(new PasswordRule("no-digit", 2, p -> p.chars().anyMatch(Character::isDigit)));
    }

    List<String> problems(String password) {
        List<String> found = new ArrayList<>();
        String failure = engine.firstFailure(password);
        if (failure != null) found.add(failure);
        return found;
    }

    boolean isGood(String password) { return engine.firstFailure(password) == null; }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, PasswordChecker> pages = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next(), name = in.next(), word = in.next();
            if (command.equals("page")) {
                pages.put(name, new PasswordChecker(Integer.parseInt(word)));
            } else if (command.equals("check")) {
                List<String> found = pages.get(name).problems(word);
                out.append(found.isEmpty() ? "-" : String.join(" ", found)).append('\n');
                found.add("seen");
            } else {
                out.append(pages.get(name).isGood(word) ? "yes\n" : "no\n");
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
