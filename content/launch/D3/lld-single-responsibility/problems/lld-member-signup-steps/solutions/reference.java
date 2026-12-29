import java.io.*;
import java.util.*;

class Form {
    final String name, plan;
    final int age;

    Form(String name, int age, String plan) {
        this.name = name;
        this.age = age;
        this.plan = plan;
    }
}

interface Rule {
    String problem(Form form);
}

interface Step {
    String name();
    void run(int number, Form form);
}

interface Audit {
    void write(String line);
}

class NameRule implements Rule {
    private final int least;

    NameRule(int least) { this.least = least; }

    public String problem(Form form) { return form.name.length() < least ? "short" : ""; }
}

class AgeRule implements Rule {
    private final int least, most;

    AgeRule(int least, int most) {
        this.least = least;
        this.most = most;
    }

    public String problem(Form form) {
        if (form.age < least) return "young";
        return form.age > most ? "old" : "";
    }
}

class MemberBook {
    private final Map<String, Form> forms = new HashMap<>();

    boolean has(String name) { return forms.containsKey(name); }

    int add(Form form) {
        forms.put(form.name, form);
        return forms.size();
    }

    int count() { return forms.size(); }
}

class LateStep {
    final Step step;
    final int number;
    final Form form;

    LateStep(Step step, int number, Form form) {
        this.step = step;
        this.number = number;
        this.form = form;
    }

    boolean works() {
        try {
            step.run(number, form);
            return true;
        } catch (RuntimeException e) {
            return false;
        }
    }
}

class SignUp {
    private final MemberBook book;
    private final Audit audit;
    private final List<Rule> rules = new ArrayList<>();
    private final List<Step> steps = new ArrayList<>();
    private List<LateStep> waiting = new ArrayList<>();

    SignUp(MemberBook book, Audit audit) {
        this.book = book;
        this.audit = audit;
    }

    void addRule(Rule rule) { rules.add(rule); }

    void addStep(Step step) { steps.add(step); }

    String join(Form form) {
        String problems = problems(form);
        if (!problems.isEmpty()) {
            note("refuse " + form.name + problems);
            return "refused" + problems;
        }
        int number = book.add(form);
        note("join " + form.name + " " + number);
        String late = "";
        for (Step step : steps) {
            LateStep work = new LateStep(step, number, form);
            if (work.works()) continue;
            note("late " + step.name() + " " + form.name);
            waiting.add(work);
            late += " " + step.name();
        }
        return "member " + number + (late.isEmpty() ? "" : " late" + late);
    }

    int retry() {
        List<LateStep> still = new ArrayList<>();
        for (LateStep work : waiting) {
            if (work.works()) note("done " + work.step.name() + " " + work.form.name);
            else still.add(work);
        }
        int done = waiting.size() - still.size();
        waiting = still;
        return done;
    }

    private String problems(Form form) {
        StringBuilder words = new StringBuilder();
        for (Rule rule : rules) {
            String word = rule.problem(form);
            if (!word.isEmpty()) words.append(' ').append(word);
        }
        if (book.has(form.name)) words.append(" taken");
        return words.toString();
    }

    private void note(String line) {
        try {
            audit.write(line);
        } catch (RuntimeException e) {
            // a lost line must not stop a sign-up
        }
    }
}

// ---- The program around your classes. ----
class PlanRule implements Rule {
    private final String plan;

    PlanRule(String plan) { this.plan = plan; }

    public String problem(Form form) { return form.plan.equals(plan) ? "full" : ""; }
}

class LoudStep implements Step {
    private final String part;
    private final Set<String> broken;
    private final StringBuilder out;

    LoudStep(String part, Set<String> broken, StringBuilder out) {
        this.part = part;
        this.broken = broken;
        this.out = out;
    }

    public String name() { return part; }

    public void run(int number, Form form) {
        if (broken.contains(part)) throw new RuntimeException(part + " is down");
        out.append(part).append(' ').append(form.name).append(' ').append(number).append('\n');
    }
}

class LoudAudit implements Audit {
    private final Set<String> broken;
    private final StringBuilder out;

    LoudAudit(Set<String> broken, StringBuilder out) {
        this.broken = broken;
        this.out = out;
    }

    public void write(String line) {
        if (broken.contains("audit")) throw new RuntimeException("audit is down");
        out.append("audit: ").append(line).append('\n');
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Set<String> broken = new HashSet<>();
        MemberBook book = new MemberBook();
        Audit audit = new LoudAudit(broken, out);
        Map<String, SignUp> desks = Map.of("gate", new SignUp(book, audit), "web", new SignUp(book, audit));
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            if (name.equals("members")) {
                out.append(book.count()).append('\n');
                continue;
            }
            String first = in.next();
            SignUp desk = desks.get(first);
            switch (name) {
                case "rule" -> {
                    String kind = in.next();
                    if (kind.equals("name")) desk.addRule(new NameRule(in.nextInt()));
                    else if (kind.equals("age")) desk.addRule(new AgeRule(in.nextInt(), in.nextInt()));
                    else desk.addRule(new PlanRule(in.next()));
                }
                case "step" -> desk.addStep(new LoudStep(in.next(), broken, out));
                case "break" -> broken.add(first);
                case "mend" -> broken.remove(first);
                case "join" -> {
                    String answer = desk.join(new Form(in.next(), in.nextInt(), in.next()));
                    out.append(answer).append('\n');
                }
                default -> {
                    int done = desk.retry();
                    out.append(done).append('\n');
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
