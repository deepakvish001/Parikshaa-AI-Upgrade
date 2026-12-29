import java.io.*;
import java.util.*;

interface Fighter {
    long power();

    long shield();
}

abstract class Ability implements Fighter {
    private Fighter inside = null;

    void wrap(Fighter fighter) { inside = fighter; }

    Fighter inside() { return inside; }

    public long power() { return inside.power(); }

    public long shield() { return inside.shield(); }
}

class Strong extends Ability {
    private final long add;

    Strong(long add) { this.add = add; }

    @Override
    public long power() { return inside().power() + add; }
}

class Rage extends Ability {
    @Override
    public long power() { return 2 * inside().power(); }

    @Override
    public long shield() { return inside().shield() / 2; }
}

class Player {
    private final Fighter body;
    private final List<Ability> worn = new ArrayList<>(); // the innermost first

    Player(Fighter body) { this.body = body; }

    private Fighter outermost() { return worn.isEmpty() ? body : worn.get(worn.size() - 1); }

    boolean gain(Ability ability) {
        if (ability.inside() != null) return false;
        ability.wrap(outermost());
        worn.add(ability);
        return true;
    }

    boolean lose(Ability ability) {
        int i = worn.indexOf(ability);
        if (i < 0) return false;
        worn.remove(i);
        if (i < worn.size()) worn.get(i).wrap(ability.inside());
        ability.wrap(null);
        return true;
    }

    long power() { return outermost().power(); }

    long shield() { return outermost().shield(); }
}

// ---- The program around your classes. ----
class Body implements Fighter {
    long p = 10, s = 10;

    public long power() { return p; }

    public long shield() { return s; }
}

class Cap extends Ability {
    private final long limit;

    Cap(long limit) { this.limit = limit; }

    @Override
    public long power() { return Math.min(limit, inside().power()); }
}

public class Main {
    static String word(boolean ok) { return ok ? "yes" : "no"; }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Body> bodies = Map.of("a", new Body(), "b", new Body());
        Map<String, Player> players = Map.of("a", new Player(bodies.get("a")), "b", new Player(bodies.get("b")));
        Map<String, Ability> abilities = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), x = in.next();
            switch (name) {
                case "strong" -> abilities.put(x, new Strong(in.nextLong()));
                case "rage" -> abilities.put(x, new Rage());
                case "cap" -> abilities.put(x, new Cap(in.nextLong()));
                case "gain" -> out.append(word(players.get(x).gain(abilities.get(in.next())))).append('\n');
                case "lose" -> out.append(word(players.get(x).lose(abilities.get(in.next())))).append('\n');
                case "train" -> {
                    bodies.get(x).p += in.nextLong();
                    bodies.get(x).s += in.nextLong();
                }
                case "at" -> {
                    Ability ability = abilities.get(x);
                    out.append(ability.inside() == null ? "free" : "" + ability.power()).append('\n');
                }
                case "power" -> out.append(players.get(x).power()).append('\n');
                default -> out.append(players.get(x).shield()).append('\n');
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
