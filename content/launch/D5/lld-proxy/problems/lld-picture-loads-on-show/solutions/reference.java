import java.io.*;
import java.util.*;

interface Picture {
    String name();
    String show();
    boolean isReady();
}

interface Loader {
    int load(String name);
}

class LazyPicture implements Picture {
    private final String name;
    private final Loader loader;
    private boolean ready = false;
    private int size;

    LazyPicture(String name, Loader loader) {
        this.name = name;
        this.loader = loader;
    }

    public String name() { return name; }

    public String show() {
        if (!ready) {
            size = loader.load(name);
            ready = true;
        }
        return name + " " + size;
    }

    public boolean isReady() { return ready; }
}

// ---- The program around your classes. ----
class Disk implements Loader {
    final Map<String, Integer> files = new HashMap<>();
    final List<String> log = new ArrayList<>();

    public int load(String name) {
        log.add(name);
        return files.getOrDefault(name, 0);
    }
}

class PlainPicture implements Picture {
    private final String name;
    private final int size;

    PlainPicture(String name, Loader loader) {
        this.name = name;
        this.size = loader.load(name);
    }

    public String name() { return name; }
    public String show() { return name + " " + size; }
    public boolean isReady() { return true; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Disk disk = new Disk();
        List<Picture> album = new ArrayList<>();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "file" -> disk.files.put(in.next(), in.nextInt());
                case "add" -> album.add(new LazyPicture(in.next(), disk));
                case "plain" -> album.add(new PlainPicture(in.next(), disk));
                case "name" -> out.append(album.get(in.nextInt() - 1).name()).append('\n');
                case "show" -> out.append(album.get(in.nextInt() - 1).show()).append('\n');
                case "ready" -> out.append(album.get(in.nextInt() - 1).isReady() ? "yes" : "no").append('\n');
                default -> {
                    out.append(disk.log.isEmpty() ? "-" : String.join(" ", disk.log)).append('\n');
                    disk.log.clear();
                }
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
