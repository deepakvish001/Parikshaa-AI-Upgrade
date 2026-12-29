import java.io.*;
import java.util.*;

interface Clock {
    int now();
}

interface Sender {
    boolean send(String who, String text);
}

class Reminder {
    final int id, due;
    final String who, text;

    Reminder(int id, int due, String who, String text) {
        this.id = id;
        this.due = due;
        this.who = who;
        this.text = text;
    }
}

interface ReminderStore {
    int add(int due, String who, String text);

    List<Reminder> waiting();

    boolean remove(int id);
}

class ReminderService {
    private final Clock clock;
    private final Sender sender;
    private final ReminderStore store;

    ReminderService(Clock clock, Sender sender, ReminderStore store) {
        this.clock = clock;
        this.sender = sender;
        this.store = store;
    }

    int remind(String who, int minutes, String text) { return store.add(clock.now() + minutes, who, text); }

    boolean cancel(int id) { return store.remove(id); }

    int tick() {
        int now = clock.now();
        List<Reminder> due = new ArrayList<>();
        for (Reminder r : store.waiting()) if (r.due <= now) due.add(r);
        due.sort((a, b) -> a.due != b.due ? a.due - b.due : a.id - b.id);
        int arrived = 0;
        for (Reminder r : due) {
            if (sender.send(r.who, r.text)) {
                store.remove(r.id);
                arrived++;
            }
        }
        return arrived;
    }
}

// ---- The program around your class. ----
class HandClock implements Clock {
    int minute = 0;

    public int now() { return minute; }
}

class Phones implements Sender {
    final Set<String> off = new HashSet<>();
    int slow = 0;
    private final HandClock clock;
    private final StringBuilder out;

    Phones(HandClock clock, StringBuilder out) {
        this.clock = clock;
        this.out = out;
    }

    public boolean send(String who, String text) {
        clock.minute += slow;
        boolean ok = !off.contains(who);
        out.append(who).append(' ').append(text).append(ok ? " ok\n" : " failed\n");
        return ok;
    }
}

class ListStore implements ReminderStore {
    private final Map<Integer, Reminder> kept = new TreeMap<>();
    private int last = 0;

    public int add(int due, String who, String text) {
        kept.put(++last, new Reminder(last, due, who, text));
        return last;
    }

    public List<Reminder> waiting() { return new ArrayList<>(kept.values()); }

    public boolean remove(int id) { return kept.remove(id) != null; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        HandClock clock = new HandClock();
        Phones phones = new Phones(clock, out);
        ListStore store = new ListStore();
        ReminderService service = new ReminderService(clock, phones, store);
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "wait" -> clock.minute += in.nextInt();
                case "remind" -> out.append(service.remind(in.next(), in.nextInt(), in.next())).append('\n');
                case "cancel" -> out.append(service.cancel(in.nextInt()) ? "yes\n" : "no\n");
                case "tick" -> {
                    int arrived = service.tick();
                    out.append(arrived).append('\n');
                }
                case "off" -> phones.off.add(in.next());
                case "on" -> phones.off.remove(in.next());
                case "slow" -> phones.slow = in.nextInt();
                default -> service = new ReminderService(clock, phones, store);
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
