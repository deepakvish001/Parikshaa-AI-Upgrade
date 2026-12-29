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

class Names {
    private final String separator;
    private final int longest;
    private final Set<String> given = new HashSet<>();

    Names(String separator, int longest) {
        this.separator = separator;
        this.longest = longest;
    }

    private static String cut(String text, int length) { return text.substring(0, Math.min(length, text.length())); }

    String give(String base) {
        String name = cut(base, longest);
        for (int number = 2; given.contains(name); number++) {
            String ending = separator + number;
            name = cut(base, longest - ending.length()) + ending;
        }
        given.add(name);
        return name;
    }
}

abstract class BaseStore implements Store {
    private final String name;
    private int used = 0;

    BaseStore(String name) { this.name = name; }

    protected abstract boolean fits(int size);

    public String name() { return name; }

    public int used() { return used; }

    public boolean keep(int size) {
        if (!fits(size)) return false;
        used += size;
        return true;
    }
}

class LimitPerFile extends BaseStore {
    LimitPerFile(String name) { super(name); }

    protected boolean fits(int size) { return size <= 100; }
}

class LimitInAll extends BaseStore {
    LimitInAll(String name) { super(name); }

    protected boolean fits(int size) { return used() + size <= 300; }
}

class OldestFirst implements Queue {
    private final String name;
    private final Deque<String> texts = new ArrayDeque<>();

    OldestFirst(String name) { this.name = name; }

    public String name() { return name; }

    public void push(String text) { texts.addLast(text); }

    public String pop() { return texts.isEmpty() ? "" : texts.pollFirst(); }
}

class NewestFirst implements Queue {
    private final String name;
    private final Deque<String> texts = new ArrayDeque<>();

    NewestFirst(String name) { this.name = name; }

    public String name() { return name; }

    public void push(String text) { texts.addLast(text); }

    public String pop() { return texts.isEmpty() ? "" : texts.pollLast(); }
}

class NimbusMail implements Mail {
    private final String name;

    NimbusMail(String name) { this.name = name; }

    public String name() { return name; }

    public String send(String to) { return name + ">" + to; }
}

class StratusMail implements Mail {
    private final String name;

    StratusMail(String name) { this.name = name; }

    public String name() { return name; }

    public String send(String to) { return to + "@" + name; }
}

class NimbusCloud implements Cloud {
    private final String app;
    private final Names names = new Names("-", 16);

    NimbusCloud(String app) { this.app = app; }

    private String name(String purpose) { return names.give((app + "-" + purpose).replace('_', '-')); }

    public Store makeStore(String purpose) { return new LimitPerFile(name(purpose)); }

    public Queue makeQueue(String purpose) { return new OldestFirst(name(purpose)); }

    public Mail makeMail(String purpose) { return new NimbusMail(name(purpose)); }
}

class StratusCloud implements Cloud {
    private final String app;
    private final Names names = new Names("_", 14);

    StratusCloud(String app) { this.app = app; }

    private String name(String purpose) { return names.give((purpose + "_" + app).replace('-', '_')); }

    public Store makeStore(String purpose) { return new LimitInAll(name(purpose)); }

    public Queue makeQueue(String purpose) { return new NewestFirst(name(purpose)); }

    public Mail makeMail(String purpose) { return new StratusMail(name(purpose)); }
}

class OrderApp {
    private final Store store;
    private final Queue queue;
    private final Mail mail;

    OrderApp(Cloud cloud, String area) {
        store = cloud.makeStore(area + "-files");
        queue = cloud.makeQueue(area + "-jobs");
        mail = cloud.makeMail(area + "-mail");
    }

    String place(String buyer, int size) {
        if (!store.keep(size)) return "refused";
        queue.push(buyer);
        return "ok";
    }

    String work() {
        String buyer = queue.pop();
        return buyer.isEmpty() ? "idle" : mail.send(buyer);
    }

    List<String> names() { return List.of(store.name(), queue.name(), mail.name()); }

    int used() { return store.used(); }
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
