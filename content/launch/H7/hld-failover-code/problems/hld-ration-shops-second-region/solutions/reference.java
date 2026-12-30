import java.io.*;
import java.util.*;

class Router {
    private static class Region {
        final String name;
        Boolean good = null; // null before the first check
        int since;           // the check that began this run of good or bad ones

        Region(String name) { this.name = name; }

        void take(int now, boolean isGood) {
            if (good != null && good == isGood) return;
            good = isGood;
            since = now;
        }
    }

    private final int slow, badFor, goodFor, hold;
    private final Region home = new Region("home"), second = new Region("second");
    private Region serving = home;
    private int moved = 0;

    Router(int slow, int badFor, int goodFor, int hold) {
        this.slow = slow;
        this.badFor = badFor;
        this.goodFor = goodFor;
        this.hold = hold;
    }

    String route(int now, Integer homeMs, Integer secondMs) {
        home.take(now, homeMs != null && homeMs <= slow);
        second.take(now, secondMs != null && secondMs <= slow);
        Region other = serving == home ? second : home;
        boolean escape = !serving.good && now - serving.since >= badFor;
        boolean back = other == home && now - home.since >= goodFor && now - moved >= hold;
        if (other.good && (escape || back)) {
            serving = other;
            moved = now;
        }
        return serving.name;
    }
}

// ---- The program around your class. ----
public class Main {
    private static Integer result(String word) {
        return word.equals("x") ? null : Integer.valueOf(word);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Router router = new Router(Integer.parseInt(s[0]), Integer.parseInt(s[1]), Integer.parseInt(s[2]), Integer.parseInt(s[3]));
        String before = "home";
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            String region = router.route(Integer.parseInt(w[0]), result(w[1]), result(w[2]));
            out.append(w[0]).append(" ").append(region).append(region.equals(before) ? "\n" : " moved\n");
            before = region;
        }
        System.out.print(out);
    }
}
