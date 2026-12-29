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
    final int days, keep;

    LogChooser(int days, int keep) {
        this.days = days;
        this.keep = keep;
    }

    List<LogFile> choose(List<LogFile> files) { return new ArrayList<>(); } // TODO: the choosing belongs here
}

class DryRemover implements Remover {
    public boolean remove(LogFile file) { return false; }
}

class CleanReport {
    private final String words;

    CleanReport(String words) { this.words = words; }

    String text() { return words; }
}

// The old cleaner: one loop that chooses, removes and reports.
class LogCleaner {
    private final LogChooser chooser;

    LogCleaner(LogChooser chooser) { this.chooser = chooser; }

    CleanReport run(List<LogFile> files, Remover remover) {
        int removed = 0;
        long freed = 0;
        String failed = "";
        for (LogFile file : files) {
            if (file.age >= chooser.days) {
                if (remover.remove(file)) {
                    removed++;
                    freed += file.kb;
                } else {
                    failed += " " + file.name;
                }
            }
        }
        return new CleanReport("removed " + removed + " freed " + freed + " failed" + (failed.isEmpty() ? " -" : failed));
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
