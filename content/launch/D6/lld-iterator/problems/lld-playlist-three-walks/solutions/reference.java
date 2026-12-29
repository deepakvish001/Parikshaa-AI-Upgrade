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
    private final List<Song> songs;
    private final int step;
    private final SongFilter filter;
    private int at;

    PlaylistWalk(List<Song> songs, int start, int step, SongFilter filter) {
        this.songs = songs;
        this.at = start;
        this.step = step;
        this.filter = filter;
    }

    private boolean inside() { return at >= 0 && at < songs.size(); }

    public boolean hasNext() {
        while (inside() && !filter.accepts(songs.get(at))) at += step;
        return inside();
    }

    public String next() {
        if (!hasNext()) return "none";
        Song song = songs.get(at);
        at += step;
        return song.name;
    }
}

class Playlist {
    private final List<Song> songs = new ArrayList<>();

    void add(Song song) { songs.add(song); }

    SongWalk forward() { return matching(song -> true); }

    SongWalk backward() { return new PlaylistWalk(songs, songs.size() - 1, -1, song -> true); }

    SongWalk matching(SongFilter filter) { return new PlaylistWalk(songs, 0, 1, filter); }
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
