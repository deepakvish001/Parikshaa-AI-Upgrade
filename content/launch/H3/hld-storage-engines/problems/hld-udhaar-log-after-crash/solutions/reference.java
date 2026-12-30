import java.io.*;
import java.util.*;

class UdhaarBook {
    private record Line(String name, int amount) {}

    private final Disk disk;
    private final Map<String, Integer> total = new HashMap<>();
    private final Map<String, List<Line>> waiting = new HashMap<>();

    UdhaarBook(Disk disk) {
        this.disk = disk;
        int good = 0;
        for (String record : disk.read()) {
            String text = textOf(record);
            if (text == null) break;
            play(text);
            good++;
        }
        disk.cut(good);
    }

    /** The text of a whole record, null for a torn one. */
    private static String textOf(String record) {
        int colon = record.indexOf(':');
        if (colon < 0) return null;
        String text = record.substring(colon + 1);
        return text.length() == Integer.parseInt(record.substring(0, colon)) ? text : null;
    }

    private void play(String text) {
        String[] w = text.split(" ");
        if (w[0].equals("add")) {
            waiting.computeIfAbsent(w[1], bill -> new ArrayList<>()).add(new Line(w[2], Integer.parseInt(w[3])));
            return;
        }
        List<Line> lines = waiting.remove(w[1]);
        if (lines != null) for (Line line : lines) total.merge(line.name(), line.amount(), Integer::sum);
    }

    private void write(String text) {
        disk.append(text.length() + ":" + text);
        play(text);
    }

    void add(int bill, String name, int amount) {
        write("add " + bill + " " + name + " " + amount);
    }

    void done(int bill) {
        write("done " + bill);
    }

    int owes(String name) {
        return total.getOrDefault(name, 0);
    }
}

// ---- The disk and the program around your class. ----
class Disk {
    private List<String> records = new ArrayList<>();
    private boolean fresh = false;

    void append(String record) {
        records.add(record);
        fresh = true;
    }

    List<String> read() {
        return new ArrayList<>(records);
    }

    void cut(int count) {
        records = new ArrayList<>(records.subList(0, Math.min(count, records.size())));
    }

    void powerCut(int keep) {
        if (fresh) {
            String last = records.remove(records.size() - 1);
            records.add(last.substring(0, Math.min(keep, last.length())));
        }
        fresh = false;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        Disk disk = new Disk();
        UdhaarBook book = new UdhaarBook(disk);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String[] w = in.readLine().split(" ");
            switch (w[0]) {
                case "add" -> book.add(Integer.parseInt(w[1]), w[2], Integer.parseInt(w[3]));
                case "done" -> book.done(Integer.parseInt(w[1]));
                case "owes" -> out.append(book.owes(w[1])).append('\n');
                default -> {
                    disk.powerCut(Integer.parseInt(w[1]));
                    book = new UdhaarBook(disk);
                    out.append("restart ").append(disk.read().size()).append('\n');
                }
            }
        }
        System.out.print(out);
    }
}
