import java.io.*;
import java.util.*;

interface Memo {}

interface Game {
    Memo save();

    void load(Memo memo);
}

class Hero implements Game {
    void earn(int amount) {} // TODO

    void pick(String item) {}

    boolean drop(String item) { return false; }

    int coins() { return 0; }

    List<String> bag() { return new ArrayList<>(); }

    public Memo save() { return null; }

    public void load(Memo memo) {}
}

class SaveShelf {
    SaveShelf(int limit) {}

    String save(String slot, Game game) { return ""; }

    boolean load(String slot, Game game) { return false; }

    boolean lock(String slot) { return false; }

    boolean unlock(String slot) { return false; }

    List<String> slots() { return new ArrayList<>(); }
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
