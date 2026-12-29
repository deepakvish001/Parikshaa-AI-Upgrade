import java.io.*;
import java.util.*;

interface Drive {
    boolean has(String path);

    void write(String path, String text);
}

class FileSaver {
    private final Drive drive;
    private final String folder;
    private final boolean replace;

    FileSaver(Drive drive) { this(drive, "docs"); }

    FileSaver(Drive drive, String folder) { this(drive, folder, true); }

    FileSaver(Drive drive, String folder, boolean replace) {
        this.drive = drive;
        this.folder = folder;
        this.replace = replace;
    }

    String save(String name, String text) {
        String first = folder + "/" + name, path = first;
        for (int number = 2; !replace && drive.has(path); number++) path = first + "-" + number;
        drive.write(path, text);
        return path;
    }
}

// ---- The program around your classes. ----
class MemoryDrive implements Drive {
    final Map<String, String> files = new HashMap<>();
    int writes = 0;

    public boolean has(String path) { return files.containsKey(path); }

    public void write(String path, String text) {
        files.put(path, text);
        writes++;
    }
}

public class Main {
    static String text(String[] a, int from) { return String.join(" ", Arrays.copyOfRange(a, from, a.length)); }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder out = new StringBuilder();
        MemoryDrive drive = new MemoryDrive();
        Map<String, FileSaver> savers = new HashMap<>();
        for (int q = Integer.parseInt(in.readLine().trim()); q > 0; q--) {
            String[] a = in.readLine().trim().split(" ");
            switch (a[0]) {
                case "saver" -> savers.put(a[1], a.length == 2 ? new FileSaver(drive)
                        : a.length == 3 ? new FileSaver(drive, a[2])
                        : new FileSaver(drive, a[2], a[3].equals("replace")));
                case "save" -> out.append(savers.get(a[1]).save(a[2], text(a, 3))).append('\n');
                case "put" -> drive.files.put(a[1], text(a, 2));
                case "delete" -> drive.files.remove(a[1]);
                case "read" -> out.append(drive.files.getOrDefault(a[1], "-")).append('\n');
                default -> out.append(drive.writes).append('\n');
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
