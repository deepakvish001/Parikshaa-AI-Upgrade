import java.io.*;
import java.util.*;

class Sticky {
    /** Given to you: call score(user, server). */
    static long score(String user, String server) {
        long h = 0;
        for (char character : (user + "/" + server).toCharArray()) h = (h + character) * (h + character) % 1000003;
        return h;
    }

    private final Set<String> servers = new HashSet<>();
    private final Map<String, String> home = new LinkedHashMap<>(); // in the order of the first visits

    /** Whether the user belongs to this server rather than to the other one, which may be null. */
    private static boolean wins(String user, String server, String other) {
        if (other == null) return true;
        long mine = score(user, server), its = score(user, other);
        return mine > its || (mine == its && server.compareTo(other) < 0);
    }

    private String best(String user) {
        String best = null;
        for (String server : servers) if (wins(user, server, best)) best = server;
        return best;
    }

    String visit(String user) {
        if (!home.containsKey(user)) home.put(user, best(user));
        return home.get(user);
    }

    List<String> up(String server) {
        List<String> moved = new ArrayList<>();
        if (!servers.add(server)) return moved;
        home.forEach((user, old) -> {
            if (wins(user, server, old)) moved.add(user);
        });
        for (String user : moved) home.put(user, server);
        return moved;
    }

    List<String> down(String server) {
        List<String> moved = new ArrayList<>();
        if (!servers.remove(server)) return moved;
        home.forEach((user, old) -> {
            if (server.equals(old)) moved.add(user);
        });
        for (String user : moved) home.put(user, best(user));
        return moved;
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        Sticky sticky = new Sticky();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String[] word = in.readLine().split(" ");
            if (word[0].equals("visit")) {
                String server = sticky.visit(word[1]);
                out.append(server == null ? "none" : server).append('\n');
            } else {
                List<String> moved = word[0].equals("up") ? sticky.up(word[1]) : sticky.down(word[1]);
                out.append("moved ").append(moved.isEmpty() ? "nobody" : String.join(" ", moved)).append('\n');
            }
        }
        System.out.print(out);
    }
}
