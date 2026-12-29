import java.io.*;
import java.util.*;

interface PlayerState {
    String name();

    void press(Player player);

    void skip(Player player);

    void hold(Player player);
}

class StoppedState implements PlayerState {
    public String name() { return "stopped"; }

    public void press(Player player) {} // TODO: the buttons of every state, and the player

    public void skip(Player player) {}

    public void hold(Player player) {}
}

class PlayingState implements PlayerState {
    public String name() { return "playing"; }

    public void press(Player player) {}

    public void skip(Player player) {}

    public void hold(Player player) {}
}

class PausedState implements PlayerState {
    public String name() { return "paused"; }

    public void press(Player player) {}

    public void skip(Player player) {}

    public void hold(Player player) {}
}

class HeldState implements PlayerState {
    HeldState(PlayerState before) {}

    public String name() { return "held"; }

    public void press(Player player) {}

    public void skip(Player player) {}

    public void hold(Player player) {}
}

class Player {
    Player(int tracks) {}

    void press() {}

    void skip() {}

    void hold() {}

    int tracks() { return 0; }

    int track() { return 0; }

    void setTrack(int number) {}

    PlayerState state() { return null; }

    void setState(PlayerState state) {}

    String show() { return ""; }
}

// ---- The program around your classes. ----
class AdState implements PlayerState {
    private int skips;
    private final PlayerState before;

    AdState(int skips, PlayerState before) {
        this.skips = skips;
        this.before = before;
    }

    public String name() { return "ad"; }

    public void press(Player player) {}

    public void skip(Player player) {
        if (--skips == 0) player.setState(before);
    }

    public void hold(Player player) { player.setState(new HeldState(this)); }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Player> players = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), who = in.next();
            if (name.equals("player")) {
                players.put(who, new Player(in.nextInt()));
                continue;
            }
            Player player = players.get(who);
            switch (name) {
                case "press" -> player.press();
                case "skip" -> player.skip();
                case "hold" -> player.hold();
                default -> player.setState(new AdState(in.nextInt(), player.state()));
            }
            out.append(player.show()).append('\n');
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
