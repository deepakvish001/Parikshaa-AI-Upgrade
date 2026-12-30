import java.io.*;
import java.util.*;

/** Given: the two providers. send is true if provider "A" or "B" took the message. */
interface Providers {
    boolean send(String provider, String id);
}

/** A message that was dropped, and why. */
record Drop(String id, String reason) {}

class Desk {
    private record Message(String id, String user, boolean otp, int taken) {}

    private record Choice(boolean on, int start, int end) {
        boolean isQuiet(int minute) {
            return start <= end ? start <= minute && minute < end : minute >= start || minute < end;
        }
    }

    private static final Choice NEVER_CHOSE = new Choice(true, 0, 0);

    private final int cap, life;
    private final Providers providers;
    private final Map<String, Choice> choices = new HashMap<>();
    private final Set<String> seen = new HashSet<>();
    private final List<Message> otps = new ArrayList<>(), offers = new ArrayList<>();
    private final Map<String, Integer> had = new HashMap<>(); // "user day" -> offers delivered

    Desk(int cap, int life, Providers providers) {
        this.cap = cap;
        this.life = life;
        this.providers = providers;
    }

    void choose(String user, boolean on, int start, int end) {
        choices.put(user, new Choice(on, start, end));
    }

    boolean take(int now, String id, String user, String kind) {
        if (!seen.add(id)) return false;
        boolean otp = kind.equals("otp");
        (otp ? otps : offers).add(new Message(id, user, otp, now));
        return true;
    }

    List<Drop> run(int now, int room) {
        List<Drop> dropped = new ArrayList<>();
        for (List<Message> waiting : List.of(otps, offers)) {
            for (Iterator<Message> it = waiting.iterator(); it.hasNext() && room > 0;) {
                Message m = it.next();
                String verdict = m.otp ? checkOtp(m, now) : checkOffer(m, now);
                if (verdict.equals("wait")) continue;
                if (!verdict.equals("go")) {
                    dropped.add(new Drop(m.id, verdict));
                } else if (deliver(m.id)) {
                    room--;
                    if (!m.otp) had.merge(m.user + " " + now / 1440, 1, Integer::sum);
                } else {
                    continue;
                }
                it.remove();
            }
        }
        return dropped;
    }

    /** "go", "wait", or the reason to drop the message. */
    private String checkOtp(Message m, int now) {
        return now - m.taken > life ? "late" : "go";
    }

    private String checkOffer(Message m, int now) {
        Choice choice = choices.getOrDefault(m.user, NEVER_CHOSE);
        if (!choice.on) return "off";
        if (choice.isQuiet(now % 1440)) return "wait";
        return had.getOrDefault(m.user + " " + now / 1440, 0) >= cap ? "wait" : "go";
    }

    private boolean deliver(String id) {
        return providers.send("A", id) || providers.send("B", id);
    }
}

// ---- The program around your class. ----
public class Main {
    static int num(String word) {
        return Integer.parseInt(word);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = num(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Set<String> broken = new HashSet<>();
        StringBuilder out = new StringBuilder();
        Desk desk = new Desk(num(s[0]), num(s[1]), (provider, id) -> {
            if (broken.contains(provider)) return false;
            out.append(id + " sent " + provider + "\n");
            return true;
        });
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            switch (w[0]) {
                case "choose" -> desk.choose(w[1], w[2].equals("on"), num(w[3]), num(w[4]));
                case "take" -> out.append(w[2]).append(desk.take(num(w[1]), w[2], w[3], w[4]) ? " queued\n" : " repeat\n");
                case "run" -> {
                    out.append("run " + w[1] + "\n");
                    for (Drop drop : desk.run(num(w[1]), num(w[2]))) out.append(drop.id() + " dropped " + drop.reason() + "\n");
                }
                case "down" -> broken.add(w[1]);
                default -> broken.remove(w[1]);
            }
        }
        System.out.print(out);
    }
}
