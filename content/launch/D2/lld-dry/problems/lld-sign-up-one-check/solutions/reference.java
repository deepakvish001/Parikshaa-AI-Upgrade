import java.io.*;
import java.util.*;

interface Rule {
    String refuse(String name);
}

class Club {
    private final List<String> members = new ArrayList<>();
    private final List<Rule> rules = new ArrayList<>();

    void addRule(Rule rule) { rules.add(rule); }

    String player(String name, int age) { return join(name, age < 12 ? "young" : ""); }

    String coach(String name, int years) { return join(name, years < 2 ? "fresh" : ""); }

    String guest(String name, int days) { return join(name, days > 7 ? "long" : ""); }

    List<String> members() { return new ArrayList<>(members); }

    private String join(String name, String own) {
        String word = refusal(name);
        if (word.isEmpty()) word = own;
        if (!word.isEmpty()) return word;
        members.add(name);
        return "ok";
    }

    private String refusal(String name) {
        if (name.length() < 3) return "short";
        if (members.contains(name)) return "taken";
        for (Rule rule : rules) {
            String word = rule.refuse(name);
            if (!word.isEmpty()) return word;
        }
        return "";
    }
}

// ---- The program around your classes. ----
class Blocked implements Rule {
    private final String name;

    Blocked(String name) { this.name = name; }

    public String refuse(String name) { return name.equals(this.name) ? "blocked" : ""; }
}

class NoDigits implements Rule {
    public String refuse(String name) { return name.chars().anyMatch(Character::isDigit) ? "digits" : ""; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Club club = new Club();
        for (int q = in.nextInt(); q > 0; q--) {
            String what = in.next();
            String line = null;
            switch (what) {
                case "new" -> club = new Club();
                case "block" -> club.addRule(new Blocked(in.next()));
                case "nodigits" -> club.addRule(new NoDigits());
                case "members" -> line = club.members().isEmpty() ? "-" : String.join(" ", club.members());
                case "player" -> line = club.player(in.next(), in.nextInt());
                case "coach" -> line = club.coach(in.next(), in.nextInt());
                default -> line = club.guest(in.next(), in.nextInt());
            }
            if (line != null) out.append(line).append('\n');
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
