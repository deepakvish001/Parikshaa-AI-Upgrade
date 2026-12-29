import java.io.*;
import java.util.*;

class Song {
    private final String title;
    private final int seconds;
    private int plays = 0;

    Song(String title, int seconds) {
        this.title = title;
        this.seconds = seconds;
    }

    String title() { return title; }

    int seconds() { return seconds; }

    void play() { plays++; }

    int plays() { return plays; }
}

class Playlist {
    private final List<Song> songs = new ArrayList<>();

    void add(Song song) { songs.add(song); }

    int length() {
        int sum = 0;
        for (Song song : songs) sum += song.seconds();
        return sum;
    }

    void playAll() {
        for (Song song : songs) song.play();
    }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Song> songs = new HashMap<>();
        Map<String, Playlist> lists = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), a = in.next();
            Song song = songs.get(a);
            Playlist list = lists.get(a);
            if (name.equals("song")) {
                int seconds = in.nextInt();
                if (song != null) out.append("taken\n");
                else songs.put(a, new Song(a, seconds));
            } else if (name.equals("list")) {
                if (list != null) out.append("taken\n");
                else lists.put(a, new Playlist());
            } else if (name.equals("play") || name.equals("plays")) {
                if (song == null) out.append("unknown\n");
                else if (name.equals("play")) song.play();
                else out.append(song.plays()).append('\n');
            } else {
                Song other = name.equals("add") ? songs.get(in.next()) : null;
                if (list == null || (name.equals("add") && other == null)) out.append("unknown\n");
                else if (name.equals("add")) list.add(other);
                else if (name.equals("playall")) list.playAll();
                else if (name.equals("length")) out.append(list.length()).append('\n');
                else lists.remove(a);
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
