import java.io.*;
import java.util.*;

class Photo {
    Photo(String caption) {} // TODO

    String caption() { return ""; }

    void setCaption(String text) {}
}

class Album {
    boolean add(Photo photo) { return false; }

    boolean remove(Photo photo) { return false; }

    boolean setNote(Photo photo, String text) { return false; }

    List<String> captions() { return new ArrayList<>(); }

    boolean setCover(Photo photo) { return false; }

    Photo cover() { return null; }

    Album copy() { return new Album(); }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Photo> photos = new HashMap<>();
        Map<String, Album> albums = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), a = in.next();
            String b = Set.of("photo", "caption", "add", "remove", "cover", "note", "copy").contains(name) ? in.next() : "";
            String text = name.equals("note") ? in.next() : "", line = null;
            boolean pair = Set.of("add", "remove", "cover", "note").contains(name);
            Album album = albums.get(a);
            Photo photo = photos.get(pair ? b : a);
            if (name.equals("photo")) {
                if (photo != null) line = "taken";
                else photos.put(a, new Photo(b));
            } else if (name.equals("album")) {
                if (album != null) line = "taken";
                else albums.put(a, new Album());
            } else if (name.equals("caption")) {
                if (photo == null) line = "unknown";
                else photo.setCaption(b);
            } else if (album == null || (pair && photo == null)) {
                line = "unknown";
            } else if (pair) {
                boolean done = switch (name) {
                    case "add" -> album.add(photo);
                    case "remove" -> album.remove(photo);
                    case "cover" -> album.setCover(photo);
                    default -> album.setNote(photo, text);
                };
                line = done ? "yes" : "no";
            } else if (name.equals("show")) {
                List<String> texts = album.captions();
                line = texts.isEmpty() ? "-" : String.join(" ", texts);
            } else if (name.equals("front")) {
                Photo front = album.cover();
                line = front == null ? "nothing" : "stranger";
                for (String p : photos.keySet()) if (photos.get(p) == front) line = p;
            } else if (name.equals("copy")) {
                if (albums.containsKey(b)) line = "taken";
                else albums.put(b, album.copy());
            } else {
                albums.remove(a);
            }
            if (line != null) out.append(line).append('\n');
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
