import java.io.*;
import java.util.*;

class Gates {
    private final String school;
    boolean opened = false;

    Gates(String school) { this.school = school; }

    boolean isOpen() { return opened; }

    void open() {
        opened = true;
        System.out.println(school + " gates open");
    }
}

class Lights {
    private final String school;
    final Set<Integer> lit = new HashSet<>();

    Lights(String school) { this.school = school; }

    boolean isOn(int room) { return lit.contains(room); }

    void on(int room) {
        lit.add(room);
        System.out.println(school + " light " + room);
    }
}

class Bell {
    private final String school;

    Bell(String school) { this.school = school; }

    void ring(int times) { System.out.println(school + " bell " + times); }
}

class SchoolMorning {
    private final Gates gates;
    private final Lights lights;
    private final Bell bell;
    private final int rooms;

    SchoolMorning(Gates gates, Lights lights, Bell bell, int rooms) {
        this.gates = gates;
        this.lights = lights;
        this.bell = bell;
        this.rooms = rooms;
    }

    int start() {
        if (!gates.isOpen()) gates.open();
        int switched = 0;
        for (int room = 1; room <= rooms; room++) {
            if (!lights.isOn(room)) {
                lights.on(room);
                switched++;
            }
        }
        bell.ring(3);
        return switched;
    }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        Map<String, Gates> gates = new HashMap<>();
        Map<String, Lights> lights = new HashMap<>();
        Map<String, SchoolMorning> mornings = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next(), name = in.next();
            switch (command) {
                case "school" -> {
                    gates.put(name, new Gates(name));
                    lights.put(name, new Lights(name));
                    mornings.put(name, new SchoolMorning(gates.get(name), lights.get(name), new Bell(name), in.nextInt()));
                }
                case "start" -> System.out.println(name + " lit " + mornings.get(name).start());
                case "guard" -> gates.get(name).opened = true;
                case "hand" -> {
                    int room = in.nextInt();
                    Set<Integer> lit = lights.get(name).lit;
                    if (!lit.remove(room)) lit.add(room);
                }
                default -> {
                    gates.get(name).opened = false;
                    lights.get(name).lit.clear();
                }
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
