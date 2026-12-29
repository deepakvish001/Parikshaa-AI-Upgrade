import java.io.*;
import java.util.*;

class Track {
    final String name;
    final List<String> artists = new ArrayList<>();

    Track(String name, String artist) {
        this.name = name;
        artists.add(artist);
    }
}

class Album {
    final String title, owner; // owner null: a compilation
    final List<Track> tracks = new ArrayList<>();

    Album(String title, String owner) {
        this.title = title;
        this.owner = owner;
    }

    boolean isBy(String artist) {
        if (artist.equals(owner)) return true;
        for (Track track : tracks) if (track.artists.contains(artist)) return true;
        return false;
    }
}

class Catalogue {
    private final Set<String> artists = new HashSet<>();
    private final Map<String, Album> albums = new LinkedHashMap<>();
    private final Map<String, Track> tracks = new LinkedHashMap<>();

    boolean addArtist(String name) { return artists.add(name); }

    boolean addAlbum(String title, String artist) { return artists.contains(artist) && add(new Album(title, artist)); }

    boolean addCompilation(String title) { return add(new Album(title, null)); }

    private boolean add(Album album) { return albums.putIfAbsent(album.title, album) == null; }

    boolean addTrack(String track, String album) {
        Album home = albums.get(album);
        if (tracks.containsKey(track) || home == null || home.owner == null) return false;
        Track made = new Track(track, home.owner);
        tracks.put(track, made);
        home.tracks.add(made);
        return true;
    }

    boolean addGuest(String track, String artist) {
        Track found = tracks.get(track);
        if (found == null || !artists.contains(artist) || found.artists.contains(artist)) return false;
        return found.artists.add(artist);
    }

    boolean include(String track, String compilation) {
        Track found = tracks.get(track);
        Album album = albums.get(compilation);
        if (found == null || album == null || album.owner != null || album.tracks.contains(found)) return false;
        return album.tracks.add(found);
    }

    boolean deleteAlbum(String title) {
        if (albums.remove(title) == null) return false;
        cleanUp();
        return true;
    }

    boolean deleteArtist(String name) {
        if (!artists.remove(name)) return false;
        albums.values().removeIf(album -> name.equals(album.owner));
        for (Track track : tracks.values()) track.artists.remove(name);
        cleanUp();
        return true;
    }

    private void cleanUp() {
        for (Track track : new ArrayList<>(tracks.values())) {
            List<Album> homes = new ArrayList<>();
            for (Album album : albums.values()) if (album.tracks.contains(track)) homes.add(album);
            if (!track.artists.isEmpty() && !homes.isEmpty()) continue;
            tracks.remove(track.name);
            for (Album album : homes) {
                album.tracks.remove(track);
                if (album.tracks.isEmpty()) albums.remove(album.title);
            }
        }
    }

    List<String> tracks(String title) {
        List<String> names = new ArrayList<>();
        if (albums.containsKey(title)) for (Track track : albums.get(title).tracks) names.add(track.name);
        return names;
    }

    List<String> artists(String track) {
        return tracks.containsKey(track) ? new ArrayList<>(tracks.get(track).artists) : new ArrayList<>();
    }

    List<String> albums(String artist) {
        List<String> titles = new ArrayList<>();
        for (Album album : albums.values()) if (album.isBy(artist)) titles.add(album.title);
        return titles;
    }

    List<String> allTracks() { return new ArrayList<>(tracks.keySet()); }

    boolean hasAlbum(String title) { return albums.containsKey(title); }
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
