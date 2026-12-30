import java.io.*;
import java.util.*;

record Entry(String name, long amount) {}

/** One line of the book. */
record Line(String id, List<Entry> entries) {}

class Ledger {
    private final Disk disk;
    private final Set<String> done = new HashSet<>();
    private final Map<String, Long> sums = new HashMap<>();

    Ledger(Disk disk) {
        this.disk = disk;
        disk.lines().forEach(this::note);
    }

    /** Bring the copy in memory up to date with one saved line. */
    private void note(Line line) {
        done.add(line.id());
        for (Entry e : line.entries()) sums.merge(e.name(), e.amount(), Long::sum);
    }

    String transfer(String id, String giver, String taker, long amount) {
        if (done.contains(id)) return "ok";
        if (!giver.equals("bank") && balance(giver) < amount) return "short";
        Line line = new Line(id, List.of(new Entry(giver, -amount), new Entry(taker, amount)));
        disk.append(line.id(), line.entries());
        note(line);
        return "ok";
    }

    long balance(String name) {
        return sums.getOrDefault(name, 0L);
    }
}

// ---- The program around your class. ----
class Crash extends Error {}

class Disk {
    private final List<Line> saved = new ArrayList<>();
    String plan = "";

    List<Line> lines() {
        return List.copyOf(saved);
    }

    void append(String id, List<Entry> entries) {
        String now = plan;
        plan = "";
        if (!now.equals("before")) saved.add(new Line(id, List.copyOf(entries)));
        if (!now.isEmpty()) throw new Crash();
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        Disk disk = new Disk();
        Ledger ledger = new Ledger(disk);
        String plan = "";
        StringBuilder out = new StringBuilder();
        for (int q = Integer.parseInt(in.readLine().trim()); q > 0; q--) {
            String[] w = in.readLine().split(" ");
            if (w[0].equals("crash")) {
                plan = w[1];
            } else if (w[0].equals("balance")) {
                out.append(w[1]).append(' ').append(ledger.balance(w[1])).append('\n');
            } else {
                disk.plan = plan;
                plan = "";
                try {
                    out.append(ledger.transfer(w[1], w[2], w[3], Long.parseLong(w[4]))).append('\n');
                } catch (Crash e) {
                    out.append("crash\n");
                    ledger = new Ledger(disk);
                }
                disk.plan = "";
            }
        }
        List<Entry> all = disk.lines().stream().flatMap(line -> line.entries().stream()).toList();
        out.append("entries ").append(all.size()).append(" sum ").append(all.stream().mapToLong(Entry::amount).sum());
        System.out.println(out);
    }
}
