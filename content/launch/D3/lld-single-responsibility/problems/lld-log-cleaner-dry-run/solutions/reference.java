import java.io.*;
import java.util.*;

class LogFile {
    final String name;
    final int kb, age;

    LogFile(String name, int kb, int age) {
        this.name = name;
        this.kb = kb;
        this.age = age;
    }
}

interface Remover {
    boolean remove(LogFile file);
}

class LogChooser {
    private final int days, keep;

    LogChooser(int days, int keep) {
        this.days = days;
        this.keep = keep;
    }

    List<LogFile> choose(List<LogFile> files) {
        List<LogFile> order = new ArrayList<>(files);
        order.sort((a, b) -> a.age != b.age ? Integer.compare(b.age, a.age) : a.name.compareTo(b.name));
        List<LogFile> chosen = new ArrayList<>();
        for (int i = 0; i < order.size() - keep; i++) {
            if (order.get(i).age >= days) chosen.add(order.get(i));
        }
        return chosen;
    }
}

class DryRemover implements Remover {
    public boolean remove(LogFile file) { return true; }
}

class CleanReport {
    private int removed = 0;
    private long freed = 0;
    private final List<String> failed = new ArrayList<>();

    void addRemoved(LogFile file) {
        removed++;
        freed += file.kb;
    }

    void addFailed(LogFile file) { failed.add(file.name); }

    String text() {
        return "removed " + removed + " freed " + freed + " failed " + (failed.isEmpty() ? "-" : String.join(" ", failed));
    }
}

class LogCleaner {
    private final LogChooser chooser;

    LogCleaner(LogChooser chooser) { this.chooser = chooser; }

    CleanReport run(List<LogFile> files, Remover remover) {
        CleanReport report = new CleanReport();
        for (LogFile file : chooser.choose(files)) {
            if (remover.remove(file)) report.addRemoved(file);
            else report.addFailed(file);
        }
        return report;
    }
}

// ---- The program around your classes. ----
class DiskRemover implements Remover {
    final Set<String> gone = new HashSet<>();
    private final Set<String> locked;
    private final StringBuilder out;

    DiskRemover(Set<String> locked, StringBuilder out) {
        this.locked = locked;
        this.out = out;
    }

    public boolean remove(LogFile file) {
        boolean free = !locked.contains(file.name);
        out.append(free ? "rm " : "locked ").append(file.name).append('\n');
        if (free) gone.add(file.name);
        return free;
    }
}

public class Main {
    static String names(List<LogFile> files) {
        List<String> names = new ArrayList<>();
        for (LogFile f : files) names.add(f.name);
        return names.isEmpty() ? "-" : String.join(" ", names);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        List<LogFile> files = new ArrayList<>();
        Set<String> locked = new HashSet<>();
        LogChooser chooser = null;
        LogCleaner cleaner = null;
        for (int q = in.nextInt(); q > 0; q--) {
            String answer;
            switch (in.next()) {
                case "rule" -> {
                    chooser = new LogChooser(in.nextInt(), in.nextInt());
                    cleaner = new LogCleaner(chooser);
                    continue;
                }
                case "file" -> { files.add(new LogFile(in.next(), in.nextInt(), in.nextInt())); continue; }
                case "lock" -> { locked.add(in.next()); continue; }
                case "choose" -> answer = names(chooser.choose(files));
                case "files" -> answer = names(files);
                case "dry" -> answer = cleaner.run(files, new DryRemover()).text();
                default -> {
                    DiskRemover disk = new DiskRemover(locked, out);
                    answer = cleaner.run(files, disk).text();
                    files.removeIf(f -> disk.gone.contains(f.name));
                }
            }
            out.append(answer).append('\n');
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
