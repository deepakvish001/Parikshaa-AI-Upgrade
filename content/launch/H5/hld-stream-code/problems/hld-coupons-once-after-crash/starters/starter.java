import java.io.*;
import java.util.*;

/** A message of the log. An "add" has a student, a "give" has a giver and a taker; the others are null. */
record Message(String desk, int number, String kind, String student, String giver, String taker, int n) {}

class Worker {
    private final Log log;
    private final Store store;

    Worker(Log log, Store store) {
        this.log = log;
        this.store = store;
    }

    void run() {
        // TODO: go on where the last worker stopped, up to the end of the log
    }
}

// ---- The program around your class: the log, the store and the crashes. ----
class Crash extends Error {}

class Log {
    final List<Message> messages = new ArrayList<>();
    Set<String> crashes = Set.of();
    int reads = 0;

    /** The message at this offset, or null after the last one. */
    Message read(int offset) {
        reads++;
        if (crashes.contains("r" + reads)) throw new Crash();
        return offset < messages.size() ? messages.get(offset) : null;
    }
}

class Store {
    final Map<String, Integer> numbers = new TreeMap<>();
    Set<String> crashes = Set.of();
    int saves = 0;

    int load(String name) {
        return numbers.getOrDefault(name, 0);
    }

    void save(Map<String, Integer> changes) {
        if (changes.size() > 4) {
            System.out.println("save too large");
            System.exit(0);
        }
        saves++;
        if (crashes.contains("b" + saves)) throw new Crash();
        numbers.putAll(changes);
        if (crashes.contains("a" + saves)) throw new Crash();
    }
}

public class Main {
    static Message read(String[] w) {
        int number = Integer.parseInt(w[2]), n = Integer.parseInt(w[w.length - 1]);
        if (w[3].equals("add")) return new Message(w[1], number, "add", w[4], null, null, n);
        return new Message(w[1], number, "give", null, w[4], w[5], n);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        Log log = new Log();
        Store store = new Store();
        for (int q = Integer.parseInt(in.readLine().trim()); q > 0; q--) {
            String[] w = in.readLine().split(" ");
            if (w[0].equals("msg")) {
                log.messages.add(read(w));
            } else if (w[0].equals("work")) {
                log.crashes = store.crashes = new HashSet<>(Arrays.asList(w));
                log.reads = store.saves = 0;
                for (boolean ended = false; !ended; ) {
                    try {
                        new Worker(log, store).run();
                        ended = true;
                    } catch (Crash crash) {
                        // the next worker goes on
                    }
                }
            } else {
                StringBuilder line = new StringBuilder();
                store.numbers.forEach((name, have) -> {
                    if (name.charAt(0) != '#' && have != 0) line.append(name).append(" ").append(have).append(" ");
                });
                System.out.println(line + "refused " + store.load("#refused"));
            }
        }
    }
}
