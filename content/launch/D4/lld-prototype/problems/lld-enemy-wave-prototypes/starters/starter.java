import java.io.*;
import java.util.*;

interface Change {
    void apply(Enemy enemy);
}

class Enemy {
    Enemy(String origin, int health, int speed) {} // TODO

    String origin() { return ""; }

    String title() { return ""; }

    int health() { return 0; }

    int speed() { return 0; }

    void rename(String title) {}

    void setSpeed(int speed) {}

    void hurt(int damage) {}

    public Enemy clone() { return null; }
}

class Spawner {
    boolean addWave(Enemy prototype) { return false; } // TODO

    Enemy spawn(String origin, Change change) { return null; }

    Enemy split(Enemy enemy) { return null; }

    int made(String origin) { return 0; }

    int alive(String origin) { return 0; }
}

// ---- The program around your classes. ----
class Faster implements Change {
    private final int value;

    Faster(int value) { this.value = value; }

    public void apply(Enemy enemy) { enemy.setSpeed(enemy.speed() + value); }
}

class Weaker implements Change {
    private final int value;

    Weaker(int value) { this.value = value; }

    public void apply(Enemy enemy) { enemy.hurt(value); }
}

class Named implements Change {
    private final String value;

    Named(String value) { this.value = value; }

    public void apply(Enemy enemy) { enemy.rename(value); }
}

public class Main {
    static String show(Enemy e) {
        return e == null ? "none\n" : e.title() + " " + e.health() + " " + e.speed() + "\n";
    }

    static Change change(String kind, String value) {
        if (kind.equals("named")) return new Named(value);
        int n = Integer.parseInt(value);
        return kind.equals("fast") ? new Faster(n) : new Weaker(n);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Spawner spawner = new Spawner();
        List<Enemy> enemies = new ArrayList<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next();
            switch (command) {
                case "new" -> {
                    spawner = new Spawner();
                    enemies = new ArrayList<>();
                }
                case "wave" -> {
                    Enemy mine = new Enemy(in.next(), in.nextInt(), in.nextInt());
                    out.append(spawner.addWave(mine) ? "yes\n" : "no\n");
                    mine.rename("used");
                    mine.hurt(1);
                }
                case "made" -> out.append(spawner.made(in.next())).append('\n');
                case "alive" -> out.append(spawner.alive(in.next())).append('\n');
                case "spawn" -> {
                    Enemy enemy = spawner.spawn(in.next(), change(in.next(), in.next()));
                    if (enemy != null) enemies.add(enemy);
                    out.append(show(enemy));
                }
                default -> {
                    int i = in.nextInt(), damage = command.equals("hurt") ? in.nextInt() : 0;
                    Enemy enemy = i <= enemies.size() ? enemies.get(i - 1) : null;
                    if (enemy != null && damage > 0) {
                        enemy.hurt(damage);
                        continue;
                    }
                    if (enemy != null && command.equals("split")) {
                        enemy = spawner.split(enemy);
                        if (enemy != null) enemies.add(enemy);
                    }
                    out.append(show(enemy));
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
