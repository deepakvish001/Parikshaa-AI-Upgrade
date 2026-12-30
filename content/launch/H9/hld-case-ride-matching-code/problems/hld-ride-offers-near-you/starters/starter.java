import java.io.*;
import java.util.*;

/** An offer of a ride to a driver; driver 0 says that nobody was found. */
record Offer(int ride, int driver) {}

class Matcher {
    Matcher(int reach, int wait, int fresh) {
        // TODO: the settings, and what you remember of drivers, rides and offers
    }

    void at(int now, int driver, int x, int y) {
    }

    List<Offer> ask(int now, int ride, int x, int y) {
        return List.of();
    }

    boolean yes(int now, int driver, int ride) {
        return false;
    }

    List<Offer> no(int now, int driver, int ride) {
        return List.of();
    }

    void done(int now, int driver) {
    }

    List<Offer> tick(int now) {
        return List.of();
    }
}

// ---- The program around your class. ----
public class Main {
    static final StringBuilder out = new StringBuilder();

    static void show(int now, List<Offer> offers) {
        for (Offer o : offers) {
            out.append(now).append(' ').append(o.ride()).append(o.driver() == 0 ? " nobody" : " offered " + o.driver()).append('\n');
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Matcher matcher = new Matcher(Integer.parseInt(s[0]), Integer.parseInt(s[1]), Integer.parseInt(s[2]));
        int clock = -1;
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int[] v = new int[w.length];
            for (int k = 1; k < w.length; k++) v[k] = Integer.parseInt(w[k]);
            int now = v[1];
            while (clock < now) {
                clock++;
                show(clock, matcher.tick(clock));
            }
            switch (w[0]) {
                case "at" -> matcher.at(now, v[2], v[3], v[4]);
                case "ask" -> show(now, matcher.ask(now, v[2], v[3], v[4]));
                case "no" -> show(now, matcher.no(now, v[2], v[3]));
                case "done" -> matcher.done(now, v[2]);
                default -> out.append(now).append(' ').append(v[3]).append(matcher.yes(now, v[2], v[3]) ? " taken " : " late ").append(v[2]).append('\n');
            }
        }
        System.out.print(out);
    }
}
