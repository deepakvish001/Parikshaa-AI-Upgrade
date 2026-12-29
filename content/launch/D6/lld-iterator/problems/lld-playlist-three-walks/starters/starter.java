import java.io.*;
import java.util.*;

class Song {
    final String name;
    final int minutes;

    Song(String name, int minutes) {
        this.name = name;
        this.minutes = minutes;
    }
}

interface SongFilter {
    boolean accepts(Song song);
}

interface SongWalk {
    boolean hasNext();

    String next();
}

class PlaylistWalk implements SongWalk {
    public boolean hasNext() { return false; } // TODO

    public String next() { return "none"; }
}

class Playlist {
    void add(Song song) {} // TODO

    SongWalk forward() { return new PlaylistWalk(); }

    SongWalk backward() { return new PlaylistWalk(); }

    SongWalk matching(SongFilter filter) { return new PlaylistWalk(); }
}

// ---- The program around your classes. ----
public class Main {
    static SongWalk start(Playlist playlist, In in) throws IOException {
        switch (in.next()) {
            case "forward": return playlist.forward();
            case "backward": return playlist.backward();
            case "long": {
                int least = in.nextInt();
                return playlist.matching(song -> song.minutes >= least);
            }
            default: {
                String letter = in.next();
                return playlist.matching(song -> song.name.startsWith(letter));
            }
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Playlist playlist = new Playlist();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            if (name.equals("add")) {
                playlist.add(new Song(in.next(), in.nextInt()));
                continue;
            }
            List<String> names = new ArrayList<>();
            if (name.equals("walk")) {
                SongWalk walk = start(playlist, in);
                while (walk.hasNext() && walk.hasNext()) names.add(walk.next());
            } else {
                int k = in.nextInt();
                SongWalk walk = start(playlist, in);
                while (k-- > 0) names.add(walk.next());
            }
            out.append(names.isEmpty() ? "-" : String.join(" ", names)).append('\n');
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
