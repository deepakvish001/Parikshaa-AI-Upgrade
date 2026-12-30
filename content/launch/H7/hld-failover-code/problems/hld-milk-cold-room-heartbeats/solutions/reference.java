import java.io.*;
import java.util.*;

class Watch {
    private static class Room {
        int newest = 0;
        Integer fell = null; // the second it went down, null when it is not down
        final TreeSet<Integer> heard = new TreeSet<>(); // the sent times that count since then
    }

    private final int suspect, down, back;
    private final Map<String, Room> rooms = new HashMap<>();

    Watch(List<String> rooms, int suspect, int down, int back) {
        this.suspect = suspect;
        this.down = down;
        this.back = back;
        for (String name : rooms) this.rooms.put(name, new Room());
    }

    /** The room as it is now: it may have gone down since the last call. */
    private Room settled(int now, String name) {
        Room room = rooms.get(name);
        if (room.fell == null && now - room.newest >= down) {
            room.fell = room.newest + down;
            room.heard.clear();
        }
        return room;
    }

    void beat(int now, String name, int sent) {
        Room room = settled(now, name);
        if (room.fell == null) {
            room.newest = Math.max(room.newest, sent);
            return;
        }
        if (sent <= room.fell) return;
        room.heard.add(sent);
        if (room.heard.size() > back) room.heard.pollFirst();
        if (room.heard.size() >= back && now - room.heard.last() < suspect) {
            room.newest = room.heard.last();
            room.fell = null;
        }
    }

    String state(int now, String name) {
        Room room = settled(now, name);
        if (room.fell != null) return "down";
        return now - room.newest >= suspect ? "suspected" : "up";
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        List<String> rooms = List.of(in.readLine().trim().split(" "));
        Watch watch = new Watch(rooms, Integer.parseInt(s[0]), Integer.parseInt(s[1]), Integer.parseInt(s[2]));
        StringBuilder out = new StringBuilder();
        for (int i = 2; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int now = Integer.parseInt(w[1]);
            if (w[0].equals("beat")) watch.beat(now, w[2], Integer.parseInt(w[3]));
            else out.append(w[2]).append(" ").append(watch.state(now, w[2])).append("\n");
        }
        System.out.print(out);
    }
}
