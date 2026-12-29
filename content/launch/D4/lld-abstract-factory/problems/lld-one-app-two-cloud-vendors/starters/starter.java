import java.io.*;
import java.util.*;

interface Store {
    String name();
    boolean keep(int size);
    int used();
}

interface Queue {
    String name();
    void push(String text);
    String pop();
}

interface Mail {
    String name();
    String send(String to);
}

interface Cloud {
    Store makeStore(String purpose);
    Queue makeQueue(String purpose);
    Mail makeMail(String purpose);
}

class NimbusCloud implements Cloud {
    // TODO: also write the classes that the clouds make
    NimbusCloud(String app) {}

    public Store makeStore(String purpose) { return null; }

    public Queue makeQueue(String purpose) { return null; }

    public Mail makeMail(String purpose) { return null; }
}

class StratusCloud implements Cloud {
    StratusCloud(String app) {}

    public Store makeStore(String purpose) { return null; }

    public Queue makeQueue(String purpose) { return null; }

    public Mail makeMail(String purpose) { return null; }
}

class OrderApp {
    OrderApp(Cloud cloud, String area) {}

    String place(String buyer, int size) { return ""; }

    String work() { return ""; }

    List<String> names() { return new ArrayList<>(); }

    int used() { return 0; }
}

// ---- The program around your classes. ----
class OwnThing implements Store, Queue, Mail {
    private final String name;
    private final List<String> texts = new ArrayList<>();
    private int sum = 0;

    OwnThing(String name) { this.name = name; }

    public String name() { return name; }
    public boolean keep(int size) { sum += size; return true; }
    public int used() { return sum; }
    public void push(String text) { texts.add(text); }
    public String pop() { return texts.isEmpty() ? "" : texts.remove(0); }
    public String send(String to) { return "mail:" + to; }
}

class OwnCloud implements Cloud {
    private int made = 0;

    private OwnThing make(String purpose) { return new OwnThing(++made + ":" + purpose); }

    public Store makeStore(String purpose) { return make(purpose); }
    public Queue makeQueue(String purpose) { return make(purpose); }
    public Mail makeMail(String purpose) { return make(purpose); }
}

public class Main {
    static Cloud open(String vendor, String app) {
        return switch (vendor) {
            case "nimbus" -> new NimbusCloud(app);
            case "stratus" -> new StratusCloud(app);
            default -> new OwnCloud();
        };
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Cloud cloud = null;
        OrderApp app = null;
        List<OrderApp> apps = new ArrayList<>();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "cloud" -> cloud = open(in.next(), in.next());
                case "app" -> apps.add(app = new OrderApp(cloud, in.next()));
                case "use" -> app = apps.get(in.nextInt() - 1);
                case "place" -> out.append(app.place(in.next(), in.nextInt())).append('\n');
                case "work" -> out.append(app.work()).append('\n');
                case "names" -> out.append(String.join(" ", app.names())).append('\n');
                default -> out.append(app.used()).append('\n');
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
