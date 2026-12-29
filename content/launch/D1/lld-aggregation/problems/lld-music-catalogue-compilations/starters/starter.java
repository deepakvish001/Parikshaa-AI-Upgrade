import java.io.*;
import java.util.*;

class Catalogue {
    // TODO: add classes of your own where they help
    boolean addArtist(String name) { return false; }

    boolean addAlbum(String title, String artist) { return false; }

    boolean addCompilation(String title) { return false; }

    boolean addTrack(String track, String album) { return false; }

    boolean addGuest(String track, String artist) { return false; }

    boolean include(String track, String compilation) { return false; }

    boolean deleteAlbum(String title) { return false; }

    boolean deleteArtist(String name) { return false; }

    List<String> tracks(String title) { return new ArrayList<>(); }

    List<String> artists(String track) { return new ArrayList<>(); }

    List<String> albums(String artist) { return new ArrayList<>(); }

    List<String> allTracks() { return new ArrayList<>(); }

    boolean hasAlbum(String title) { return false; }
}

// ---- The program around your class. ----
public class Main {
    private static final StringBuilder out = new StringBuilder();

    private static void say(boolean answer) { out.append(answer ? "yes\n" : "no\n"); }

    private static void say(List<String> names) {
        out.append(names.isEmpty() ? "-" : String.join(" ", names)).append('\n');
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        Catalogue[] both = {new Catalogue(), new Catalogue()};
        Catalogue now = both[0];
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "use" -> now = both[in.nextInt() - 1];
                case "artist" -> say(now.addArtist(in.next()));
                case "album" -> say(now.addAlbum(in.next(), in.next()));
                case "comp" -> say(now.addCompilation(in.next()));
                case "track" -> say(now.addTrack(in.next(), in.next()));
                case "guest" -> say(now.addGuest(in.next(), in.next()));
                case "include" -> say(now.include(in.next(), in.next()));
                case "delalbum" -> say(now.deleteAlbum(in.next()));
                case "delartist" -> say(now.deleteArtist(in.next()));
                case "tracks" -> say(now.tracks(in.next()));
                case "artists" -> say(now.artists(in.next()));
                case "albums" -> say(now.albums(in.next()));
                case "all" -> say(now.allTracks());
                default -> say(now.hasAlbum(in.next()));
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
