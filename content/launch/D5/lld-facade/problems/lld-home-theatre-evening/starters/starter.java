import java.io.*;
import java.util.*;

class Lights {
    private final String hall;
    int now = 100;

    Lights(String hall) { this.hall = hall; }

    int level() { return now; }

    void dim(int level) {
        now = level;
        System.out.println(hall + " lights " + level);
    }
}

class Machine {
    private final String title;
    boolean running = false;

    Machine(String hall, String name) { title = hall + " " + name; }

    boolean isOn() { return running; }

    void on() {
        running = true;
        System.out.println(title + " on");
    }

    void off() {
        running = false;
        System.out.println(title + " off");
    }
}

class Player {
    private final String hall;

    Player(String hall) { this.hall = hall; }

    void play(String film) { System.out.println(hall + " play " + film); }

    void stop() { System.out.println(hall + " player stop"); }
}

class HomeTheatre {
    HomeTheatre(Lights lights, Machine projector, Machine sound, Player player) {} // TODO

    boolean start(String film) { return false; }

    boolean stop() { return false; }
}

// ---- The program around your classes. ----
class Hall {
    final Lights lights;
    final Machine projector, sound;
    final HomeTheatre theatre;

    Hall(String name) {
        lights = new Lights(name);
        projector = new Machine(name, "projector");
        sound = new Machine(name, "sound");
        theatre = new HomeTheatre(lights, projector, sound, new Player(name));
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        Map<String, Hall> halls = new HashMap<>();
        Hall hall = null;
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "hall" -> hall = halls.computeIfAbsent(in.next(), Hall::new);
                case "start" -> System.out.println(hall.theatre.start(in.next()) ? "started" : "refused");
                case "stop" -> System.out.println(hall.theatre.stop() ? "stopped" : "refused");
                case "lights" -> hall.lights.now = in.nextInt();
                case "projector" -> hall.projector.running = !hall.projector.running;
                default -> hall.sound.running = !hall.sound.running;
            }
        }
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
