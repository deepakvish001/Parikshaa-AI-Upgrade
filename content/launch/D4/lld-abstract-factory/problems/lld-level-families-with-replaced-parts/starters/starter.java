import java.io.*;
import java.util.*;

interface Enemy {
    String name();
    int hit(int force);
}

interface Ground {
    String name();
    int force(int damage);
}

interface Prize {
    String name();
    int coins();
}

interface WorldKit {
    Enemy makeEnemy();
    Ground makeGround();
    Prize makePrize();
}

class ForestKit implements WorldKit {
    // TODO: also write the enemies, grounds and prizes
    public Enemy makeEnemy() { return null; }

    public Ground makeGround() { return null; }

    public Prize makePrize() { return null; }
}

class SnowKit implements WorldKit {
    public Enemy makeEnemy() { return null; }

    public Ground makeGround() { return null; }

    public Prize makePrize() { return null; }
}

class LevelKit implements WorldKit {
    LevelKit(WorldKit parent) {}

    public Enemy makeEnemy() { return null; }

    public Ground makeGround() { return null; }

    public Prize makePrize() { return null; }

    void replaceEnemy(WorldKit kit) {}

    void replaceGround(WorldKit kit) {}

    void replacePrize(WorldKit kit) {}

    void restoreEnemy() {}

    void restoreGround() {}

    void restorePrize() {}
}

class Room {
    Room(WorldKit kit) {}

    List<String> look() { return new ArrayList<>(); }

    String hit(int damage) { return ""; }

    int coins() { return 0; }
}

// ---- The program around your classes. ----
class OwnPart implements Enemy, Ground, Prize {
    private final String name;
    private final int number;
    private int strength;

    OwnPart(String name, int number, int strength) {
        this.name = name;
        this.number = number;
        this.strength = strength;
    }

    public String name() { return name; }
    public int hit(int force) { return strength = Math.max(0, strength - force); }
    public int force(int damage) { return damage + 1; }
    public int coins() { return number; }
}

class OwnKit implements WorldKit {
    private final String word;
    private final int strength;
    private int made = 0;

    OwnKit(String word, int strength) {
        this.word = word;
        this.strength = strength;
    }

    private OwnPart make(String part) {
        made++;
        return new OwnPart(word + "-" + part + "-" + made, made, strength);
    }

    public Enemy makeEnemy() { return make("enemy"); }
    public Ground makeGround() { return make("ground"); }
    public Prize makePrize() { return make("prize"); }
}

public class Main {
    static void replace(LevelKit level, String part, WorldKit source) {
        if (part.equals("enemy")) level.replaceEnemy(source);
        else if (part.equals("ground")) level.replaceGround(source);
        else level.replacePrize(source);
    }

    static void restore(LevelKit level, String part) {
        if (part.equals("enemy")) level.restoreEnemy();
        else if (part.equals("ground")) level.restoreGround();
        else level.restorePrize();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        List<WorldKit> kits = new ArrayList<>();
        List<Room> rooms = new ArrayList<>();
        Room room = null;
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "kit" -> {
                    String kind = in.next();
                    if (kind.equals("level")) kits.add(new LevelKit(kits.get(in.nextInt() - 1)));
                    else if (kind.equals("own")) kits.add(new OwnKit(in.next(), in.nextInt()));
                    else kits.add(kind.equals("forest") ? new ForestKit() : new SnowKit());
                }
                case "replace" -> {
                    LevelKit level = (LevelKit) kits.get(in.nextInt() - 1);
                    String part = in.next();
                    replace(level, part, kits.get(in.nextInt() - 1));
                }
                case "restore" -> restore((LevelKit) kits.get(in.nextInt() - 1), in.next());
                case "room" -> rooms.add(room = new Room(kits.get(in.nextInt() - 1)));
                case "use" -> room = rooms.get(in.nextInt() - 1);
                case "look" -> out.append(String.join(" ", room.look())).append('\n');
                case "hit" -> out.append(room.hit(in.nextInt())).append('\n');
                default -> out.append(room.coins()).append('\n');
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
