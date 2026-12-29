import java.io.*;
import java.util.*;

class Note {
    final String id, author, topic;
    int stars;

    Note(String id, String author, String topic, int stars) {
        this.id = id;
        this.author = author;
        this.topic = topic;
        this.stars = stars;
    }

    Note copy() { return new Note(id, author, topic, stars); }
}

class NoteRepository {
    void save(Note note) {} // TODO

    Note byId(String id) { return null; }

    boolean remove(String id) { return false; }

    List<Note> writtenBy(String author) { return new ArrayList<>(); }

    List<Note> aboutTopic(String topic) { return new ArrayList<>(); }

    List<Note> starredAtLeast(int stars) { return new ArrayList<>(); }
}

// ---- The program around your classes. ----
public class Main {
    static String ids(List<Note> notes) {
        List<String> ids = new ArrayList<>();
        for (Note n : notes) ids.add(n.id);
        return ids.isEmpty() ? "-" : String.join(" ", ids);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        NoteRepository repo = new NoteRepository();
        Note last = null;
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            switch (name) {
                case "save" -> {
                    last = new Note(in.next(), in.next(), in.next(), in.nextInt());
                    repo.save(last);
                }
                case "touch" -> {
                    int stars = in.nextInt();
                    if (last != null) last.stars = stars;
                }
                case "peek", "star" -> {
                    Note note = repo.byId(in.next());
                    int stars = in.nextInt();
                    if (note != null) {
                        note.stars = stars;
                        if (name.equals("star")) repo.save(note);
                    }
                }
                case "wipe" -> {
                    List<Note> notes = repo.writtenBy(in.next());
                    for (Note n : notes) n.stars = 0;
                    notes.clear();
                }
                case "remove" -> out.append(repo.remove(in.next()) ? "yes\n" : "no\n");
                case "get" -> {
                    Note n = repo.byId(in.next());
                    out.append(n == null ? "none" : n.author + " " + n.topic + " " + n.stars).append('\n');
                }
                case "by" -> out.append(ids(repo.writtenBy(in.next()))).append('\n');
                case "about" -> out.append(ids(repo.aboutTopic(in.next()))).append('\n');
                default -> out.append(ids(repo.starredAtLeast(in.nextInt()))).append('\n');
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
