import java.io.*;
import java.util.*;

interface PlayerState {
    String name();

    void press(Player player);

    void skip(Player player);

    void hold(Player player);
}

abstract class LiveState implements PlayerState {
    public void hold(Player player) { player.setState(new HeldState(this)); }
}

class StoppedState extends LiveState {
    public String name() { return "stopped"; }

    public void press(Player player) { player.setState(new PlayingState()); }

    public void skip(Player player) { player.setTrack(player.track() % player.tracks() + 1); }
}

class PlayingState extends LiveState {
    public String name() { return "playing"; }

    public void press(Player player) { player.setState(new PausedState()); }

    public void skip(Player player) {
        if (player.track() == player.tracks()) player.setState(new StoppedState());
        player.setTrack(player.track() % player.tracks() + 1);
    }
}

class PausedState extends LiveState {
    public String name() { return "paused"; }

    public void press(Player player) { player.setState(new PlayingState()); }

    public void skip(Player player) {
        player.setState(new StoppedState());
        player.setTrack(1);
    }
}

class HeldState implements PlayerState {
    private final PlayerState before;

    HeldState(PlayerState before) { this.before = before; }

    public String name() { return "held"; }

    public void press(Player player) {}

    public void skip(Player player) {}

    public void hold(Player player) { player.setState(before); }
}

class Player {
    private final int tracks;
    private int track = 1;
    private PlayerState state = new StoppedState();

    Player(int tracks) { this.tracks = tracks; }

    void press() { state.press(this); }

    void skip() { state.skip(this); }

    void hold() { state.hold(this); }

    int tracks() { return tracks; }

    int track() { return track; }

    void setTrack(int number) { track = number; }

    PlayerState state() { return state; }

    void setState(PlayerState state) { this.state = state; }

    String show() { return state.name() + " " + track; }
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
