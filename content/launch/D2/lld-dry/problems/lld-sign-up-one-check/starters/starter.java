import java.io.*;
import java.util.*;

interface Rule {
    String refuse(String name);
}

class Club {
    private final List<String> members = new ArrayList<>();

    void addRule(Rule rule) {} // TODO: one rule for all three desks

    String player(String name, int age) {
        if (name.length() < 3) return "short";
        if (members.contains(name)) return "taken";
        if (age < 12) return "young";
        members.add(name);
        return "ok";
    }

    String coach(String name, int years) {
        if (name.length() < 3) return "short";
        if (members.contains(name)) return "taken";
        if (years < 2) return "fresh";
        members.add(name);
        return "ok";
    }

    String guest(String name, int days) {
        if (name.length() < 3) return "short";
        if (members.contains(name)) return "taken";
        if (days > 7) return "long";
        members.add(name);
        return "ok";
    }

    List<String> members() { return new ArrayList<>(members); }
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
