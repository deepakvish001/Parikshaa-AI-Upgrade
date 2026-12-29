import java.io.*;
import java.util.*;

interface SpaceObject {
    long life();

    void lose(long amount);

    String meet(SpaceObject other);

    String meetRock(SpaceObject rock);

    String meetShip(SpaceObject ship);

    String meetMine(SpaceObject mine);
}

class Rock implements SpaceObject {
    Rock(long size) {} // TODO
    public long life() { return 0; }
    public void lose(long amount) {}
    public String meet(SpaceObject other) { return ""; }
    public String meetRock(SpaceObject rock) { return ""; }
    public String meetShip(SpaceObject ship) { return ""; }
    public String meetMine(SpaceObject mine) { return ""; }
}

class Ship implements SpaceObject {
    Ship(long shield) {}
    public long life() { return 0; }
    public void lose(long amount) {}
    public String meet(SpaceObject other) { return ""; }
    public String meetRock(SpaceObject rock) { return ""; }
    public String meetShip(SpaceObject ship) { return ""; }
    public String meetMine(SpaceObject mine) { return ""; }
}

class Mine implements SpaceObject {
    Mine(long power) {}
    public long life() { return 0; }
    public void lose(long amount) {}
    public String meet(SpaceObject other) { return ""; }
    public String meetRock(SpaceObject rock) { return ""; }
    public String meetShip(SpaceObject ship) { return ""; }
    public String meetMine(SpaceObject mine) { return ""; }
}

// ---- The program around your classes. ----
class Cloud implements SpaceObject {
    public long life() { return 1; }

    public void lose(long amount) {}

    public String meet(SpaceObject other) {
        other.lose(1);
        return "fog";
    }

    public String meetRock(SpaceObject rock) {
        rock.lose(2);
        return "soak";
    }

    public String meetShip(SpaceObject ship) { return "hide"; }

    public String meetMine(SpaceObject mine) {
        mine.lose(mine.life());
        return "fizzle";
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, SpaceObject> space = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), a = in.next();
            switch (name) {
                case "rock" -> space.put(a, new Rock(in.nextLong()));
                case "ship" -> space.put(a, new Ship(in.nextLong()));
                case "mine" -> space.put(a, new Mine(in.nextLong()));
                case "cloud" -> space.put(a, new Cloud());
                case "life" -> out.append(space.get(a).life()).append('\n');
                default -> {
                    SpaceObject x = space.get(a), y = space.get(in.next());
                    if (x.life() > 0 && y.life() > 0) {
                        String word = x.meet(y);
                        out.append(word).append(' ').append(x.life()).append(' ').append(y.life()).append('\n');
                    } else {
                        out.append("gone\n");
                    }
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
