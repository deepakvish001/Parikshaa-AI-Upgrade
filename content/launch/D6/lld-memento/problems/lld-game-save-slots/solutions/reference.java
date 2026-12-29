import java.io.*;
import java.util.*;

interface Memo {}

interface Game {
    Memo save();

    void load(Memo memo);
}

class Hero implements Game {
    private static final class HeroMemo implements Memo {
        private final int coins;
        private final List<String> bag;

        HeroMemo(int coins, List<String> bag) {
            this.coins = coins;
            this.bag = new ArrayList<>(bag);
        }
    }

    private int coins = 0;
    private List<String> bag = new ArrayList<>();

    void earn(int amount) { coins += amount; }

    void pick(String item) { bag.add(item); }

    boolean drop(String item) { return bag.remove(item); }

    int coins() { return coins; }

    List<String> bag() { return new ArrayList<>(bag); }

    public Memo save() { return new HeroMemo(coins, bag); }

    public void load(Memo memo) {
        HeroMemo saved = (HeroMemo) memo;
        coins = saved.coins;
        bag = new ArrayList<>(saved.bag);
    }
}

class SaveShelf {
    private final int limit;
    private final Map<String, Memo> saves = new LinkedHashMap<>(); // oldest first
    private final Set<String> locked = new HashSet<>();

    SaveShelf(int limit) { this.limit = limit; }

    String save(String slot, Game game) {
        if (locked.contains(slot)) return "locked";
        boolean filled = saves.containsKey(slot);
        if (filled) {
            saves.remove(slot);
        } else if (saves.size() == limit) {
            String oldest = oldestFree();
            if (oldest == null) return "full";
            saves.remove(oldest);
        }
        saves.put(slot, game.save());
        return filled ? "replaced" : "saved";
    }

    private String oldestFree() {
        for (String s : saves.keySet()) if (!locked.contains(s)) return s;
        return null;
    }

    boolean load(String slot, Game game) {
        if (!saves.containsKey(slot)) return false;
        game.load(saves.get(slot));
        return true;
    }

    boolean lock(String slot) {
        if (!saves.containsKey(slot)) return false;
        locked.add(slot);
        return true;
    }

    boolean unlock(String slot) {
        locked.remove(slot);
        return saves.containsKey(slot);
    }

    List<String> slots() { return new ArrayList<>(saves.keySet()); }
}

// ---- The program around your classes. ----
class Race implements Game {
    private static final class Laps implements Memo {
        final int laps;

        Laps(int laps) { this.laps = laps; }
    }

    int laps = 0, asked = 0;

    public Memo save() {
        asked++;
        return new Laps(laps);
    }

    public void load(Memo memo) { laps = ((Laps) memo).laps; }
}

public class Main {
    static String yes(boolean b) { return b ? "yes" : "no"; }

    static String list(List<String> l) { return l.isEmpty() ? "-" : String.join(" ", l); }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        int q = in.nextInt(), limit = in.nextInt();
        Hero hero = new Hero();
        Race race = new Race();
        SaveShelf heroShelf = new SaveShelf(limit), raceShelf = new SaveShelf(limit);
        boolean racing = false;
        for (; q > 0; q--) {
            SaveShelf shelf = racing ? raceShelf : heroShelf;
            Game game = racing ? race : hero;
            String line = null;
            switch (in.next()) {
                case "earn" -> hero.earn(in.nextInt());
                case "pick" -> hero.pick(in.next());
                case "drop" -> line = yes(hero.drop(in.next()));
                case "lap" -> race.laps++;
                case "fresh" -> hero = new Hero();
                case "hero" -> line = hero.coins() + " " + list(hero.bag());
                case "race" -> line = race.laps + " " + race.asked;
                case "use" -> racing = in.next().equals("race");
                case "save" -> line = shelf.save(in.next(), game);
                case "load" -> line = yes(shelf.load(in.next(), game));
                case "lock" -> line = yes(shelf.lock(in.next()));
                case "unlock" -> line = yes(shelf.unlock(in.next()));
                default -> line = list(shelf.slots());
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
