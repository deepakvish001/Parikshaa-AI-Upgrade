import java.io.*;
import java.util.*;

class StoreDown extends RuntimeException {}

interface Store {
    /** The value under this key, or null. */
    String read(String key);

    void write(Map<String, String> changes);
}

class PermitService {
    private final Store store;

    PermitService(Store store) { this.store = store; }

    // Under "last": the last number. "permit:P7": the day it is over. "plate:KA5": its newest permit.
    // "request:r1": permit, plate and days, with spaces between.

    private boolean valid(int now, String permit) {
        String end = store.read("permit:" + permit);
        return end != null && now < Integer.parseInt(end);
    }

    String issue(int now, String request, String plate, int days) {
        String before = store.read("request:" + request);
        if (before != null) {
            String permit = before.split(" ")[0];
            return before.equals(permit + " " + plate + " " + days) ? permit : "mismatch";
        }
        String held = check(now, plate);
        if (!held.equals("none")) return "already " + held;
        String last = store.read("last");
        int number = last == null ? 1 : Integer.parseInt(last) + 1;
        String permit = "P" + number;
        store.write(Map.of(
            "last", "" + number,
            "permit:" + permit, "" + (now + days),
            "plate:" + plate, permit,
            "request:" + request, permit + " " + plate + " " + days));
        return permit;
    }

    String check(int now, String plate) {
        String newest = store.read("plate:" + plate);
        return newest != null && valid(now, newest) ? newest : "none";
    }

    String cancel(int now, String permit) {
        if (!valid(now, permit)) return "not valid";
        store.write(Map.of("permit:" + permit, "" + now));
        return "cancelled";
    }
}

// ---- The program around your class: it plays the store and its failures. ----
class TooManyReads extends Error {}

class Shelf implements Store {
    private final Map<String, String> saved = new HashMap<>();
    String trouble = "";
    int reads = 0;

    public String read(String key) {
        if (++reads > 4) throw new TooManyReads();
        return saved.get(key);
    }

    public void write(Map<String, String> changes) {
        String now = trouble;
        trouble = "";
        if (!now.equals("down")) saved.putAll(changes);
        if (!now.isEmpty()) throw new StoreDown();
    }
}

public class Main {
    static String answer(PermitService service, String[] w) {
        int now = Integer.parseInt(w[1]);
        try {
            return switch (w[0]) {
                case "issue" -> service.issue(now, w[2], w[3], Integer.parseInt(w[4]));
                case "check" -> service.check(now, w[2]);
                default -> service.cancel(now, w[2]);
            };
        } catch (StoreDown e) {
            return "no answer";
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        Shelf store = new Shelf();
        StringBuilder out = new StringBuilder();
        try {
            for (int q = Integer.parseInt(in.readLine().trim()); q > 0; q--) {
                String[] w = in.readLine().split(" ");
                if (w[0].equals("down") || w[0].equals("lost")) {
                    store.trouble = w[0];
                    continue;
                }
                store.reads = 0;
                out.append(answer(new PermitService(store), w)).append("\n");
            }
        } catch (TooManyReads e) {
            out.append("too many reads\n");
        }
        System.out.print(out);
    }
}
