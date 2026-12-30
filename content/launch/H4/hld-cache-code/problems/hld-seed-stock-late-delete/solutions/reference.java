import java.io.*;
import java.util.*;

record Copy(int packets, int version) {}

class StockServer {
    private record Local(Copy copy, int end) {}

    private final Shared shared;
    private final int life;
    private final Map<String, Local> local = new HashMap<>();
    private final Map<String, Integer> seen = new HashMap<>(); // seed: the highest version seen

    StockServer(Shared shared, int life) {
        this.shared = shared;
        this.life = life;
    }

    /** Remembers the version; true if a copy with it is not old. */
    private boolean see(String seed, int version) {
        return seen.merge(seed, version, Math::max) == version;
    }

    Copy read(int now, String seed) {
        Local mine = local.get(seed);
        if (mine != null && now < mine.end() && see(seed, mine.copy().version())) return mine.copy();
        Copy copy = shared.get(seed);
        if (copy == null || !see(seed, copy.version())) return null;
        local.put(seed, new Local(copy, now + life));
        return copy;
    }

    void answer(int now, String seed, int packets, int version) {
        Copy copy = shared.get(seed);
        if (copy != null) see(seed, copy.version());
        if (!see(seed, version)) return;
        shared.put(seed, packets, version);
        local.put(seed, new Local(new Copy(packets, version), now + life));
    }

    void message(int now, String seed, int version) {
        see(seed, version);
        Copy copy = shared.get(seed);
        if (copy != null && !see(seed, copy.version())) shared.delete(seed);
    }
}

// ---- The program around your class. ----
/** The cache that all servers use. */
class Shared {
    private final Map<String, Copy> copies = new HashMap<>();

    Copy get(String seed) {
        return copies.get(seed);
    }

    void put(String seed, int packets, int version) {
        copies.put(seed, new Copy(packets, version));
    }

    void delete(String seed) {
        copies.remove(seed);
    }
}

public class Main {
    record Question(StockServer server, String seed, Copy found) {}

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Shared shared = new Shared();
        StockServer[] servers = new StockServer[Integer.parseInt(s[0])];
        for (int i = 0; i < servers.length; i++) servers[i] = new StockServer(shared, Integer.parseInt(s[1]));
        Map<String, Copy> database = new HashMap<>();
        Map<String, Question> asking = new HashMap<>();
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int now = Integer.parseInt(w[1]);
            switch (w[0]) {
                case "stock" -> {
                    Copy old = database.get(w[2]);
                    database.put(w[2], new Copy(Integer.parseInt(w[3]), old == null ? 1 : old.version() + 1));
                }
                case "read" -> {
                    StockServer server = servers[Integer.parseInt(w[3]) - 1];
                    Copy found = server.read(now, w[4]);
                    if (found == null) asking.put(w[2], new Question(server, w[4], database.get(w[4])));
                    out.append(w[2]).append(found == null ? " asks database" : text(found)).append('\n');
                }
                case "message" -> servers[Integer.parseInt(w[2]) - 1].message(now, w[3], Integer.parseInt(w[4]));
                default -> {
                    Question asked = asking.get(w[2]);
                    if (asked == null) continue;
                    asked.server().answer(now, asked.seed(), asked.found().packets(), asked.found().version());
                    out.append(w[2]).append(text(asked.found())).append('\n');
                }
            }
        }
        System.out.print(out);
    }

    static String text(Copy copy) {
        return " " + copy.packets() + " v" + copy.version();
    }
}
