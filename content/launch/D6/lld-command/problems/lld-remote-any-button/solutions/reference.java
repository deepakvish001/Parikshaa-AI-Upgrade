import java.io.*;
import java.util.*;

interface Lamp {
    void on();
    void off();
}

interface Command {
    void run();
}

class TurnOn implements Command {
    private final Lamp lamp;

    TurnOn(Lamp lamp) { this.lamp = lamp; }

    public void run() { lamp.on(); }
}

class TurnOff implements Command {
    private final Lamp lamp;

    TurnOff(Lamp lamp) { this.lamp = lamp; }

    public void run() { lamp.off(); }
}

class Remote {
    private final int size;
    private final Map<Integer, Command> buttons = new HashMap<>();

    Remote(int size) { this.size = size; }

    boolean program(int button, Command command) {
        if (button < 1 || button > size) return false;
        buttons.put(button, command);
        return true;
    }

    boolean press(int button) {
        Command command = buttons.get(button);
        if (command == null) return false;
        command.run();
        return true;
    }
}

// ---- The program around your classes. ----
class DiaryLamp implements Lamp {
    private final String name;
    private final List<String> diary;

    DiaryLamp(String name, List<String> diary) {
        this.name = name;
        this.diary = diary;
    }

    public void on() { diary.add(name + "-on"); }

    public void off() { diary.add(name + "-off"); }
}

class Louder implements Command {
    private static int volume = 10;
    private final int step;
    private final List<String> diary;

    Louder(int step, List<String> diary) {
        this.step = step;
        this.diary = diary;
    }

    public void run() {
        volume += step;
        diary.add("volume-" + volume);
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        List<String> diary = new ArrayList<>();
        Map<String, Remote> remotes = Map.of("a", new Remote(5), "b", new Remote(2));
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            if (name.equals("diary")) {
                out.append(diary.isEmpty() ? "-" : String.join(" ", diary)).append('\n');
                diary.clear();
                continue;
            }
            Remote remote = remotes.get(in.next());
            int button = in.nextInt();
            boolean ok = switch (name) {
                case "on" -> remote.program(button, new TurnOn(new DiaryLamp(in.next(), diary)));
                case "off" -> remote.program(button, new TurnOff(new DiaryLamp(in.next(), diary)));
                case "louder" -> remote.program(button, new Louder(in.nextInt(), diary));
                default -> remote.press(button);
            };
            out.append(ok ? "ok" : "no").append('\n');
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
