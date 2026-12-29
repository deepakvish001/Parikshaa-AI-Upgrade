import java.io.*;
import java.util.*;

interface SongWalk {
    boolean hasNext();

    String next();
}

interface Entry {
    SongWalk walk();
}

class OneSongWalk implements SongWalk {
    private final String name;
    private boolean given = false;

    OneSongWalk(String name) { this.name = name; }

    public boolean hasNext() { return !given; }

    public String next() {
        if (given) return "none";
        given = true;
        return name;
    }
}

class Song implements Entry {
    private final String name;

    Song(String name) { this.name = name; }

    public SongWalk walk() { return new OneSongWalk(name); }
}

class FolderWalk implements SongWalk {
    private final List<Entry> entries;
    private int place = 0;
    private SongWalk current = null;

    FolderWalk(List<Entry> entries) { this.entries = entries; }

    public boolean hasNext() {
        while (current == null || !current.hasNext()) {
            if (place == entries.size()) return false;
            current = entries.get(place++).walk();
        }
        return true;
    }

    public String next() { return hasNext() ? current.next() : "none"; }
}

class Folder implements Entry {
    private final List<Entry> entries = new ArrayList<>();

    void add(Entry entry) { entries.add(entry); }

    public SongWalk walk() { return new FolderWalk(entries); }
}

// ---- The program around your classes. ----
class Remote implements Entry {
    static final List<String> LOG = new ArrayList<>();
    private final String name;
    private final int size;

    Remote(String name, int size) {
        this.name = name;
        this.size = size;
    }

    public SongWalk walk() {
        LOG.add("open:" + name);
        return new SongWalk() {
            private int at = 0;

            public boolean hasNext() { return at < size; }

            public String next() {
                if (at == size) return "none";
                String song = name + "-" + ++at;
                LOG.add("take:" + song);
                return song;
            }
        };
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Folder> folders = new HashMap<>();
        Map<String, SongWalk> walks = new HashMap<>();
        folders.put("lib", new Folder());
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "folder" -> {
                    walks.clear();
                    Folder parent = folders.get(in.next()), child = new Folder();
                    parent.add(child);
                    folders.put(in.next(), child);
                }
                case "song" -> {
                    walks.clear();
                    folders.get(in.next()).add(new Song(in.next()));
                }
                case "remote" -> {
                    walks.clear();
                    folders.get(in.next()).add(new Remote(in.next(), in.nextInt()));
                }
                case "walk" -> walks.put(in.next(), folders.get(in.next()).walk());
                case "more" -> out.append(walks.get(in.next()).hasNext() ? "yes\n" : "no\n");
                case "next" -> {
                    SongWalk walk = walks.get(in.next());
                    List<String> names = new ArrayList<>();
                    for (int k = in.nextInt(); k > 0; k--) names.add(walk.next());
                    out.append(String.join(" ", names)).append('\n');
                }
                default -> {
                    out.append(Remote.LOG.isEmpty() ? "-" : String.join(" ", Remote.LOG)).append('\n');
                    Remote.LOG.clear();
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
