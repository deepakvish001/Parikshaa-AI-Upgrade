import java.io.*;
import java.util.*;

class Player {
    private record Piece(long kbits, long ms) {}

    private final int[] rates;
    private final int length, low, high, calm;
    private final Deque<Piece> pieces = new ArrayDeque<>(); // the last three that arrived
    private long reserve = 0, seen = 0, asked = 0;
    private int last = 0, count = 0;

    Player(int[] rates, int length, int low, int high, int calm) {
        this.rates = rates;
        this.length = length;
        this.low = low;
        this.high = high;
        this.calm = calm;
    }

    /** Brings the reserve up to date: the video has played since the last call. */
    private void playUntil(long now) {
        reserve = Math.max(0, reserve - (now - seen));
        seen = now;
    }

    private int goal(int top) {
        long kbits = 0, ms = 0;
        for (Piece p : pieces) {
            kbits += p.kbits;
            ms += p.ms;
        }
        long speed = kbits * 1000 / ms;
        int best = 0;
        for (int q = 0; q <= top; q++) if (rates[q] * 5L <= speed * 4) best = q;
        return best;
    }

    int pick(long now, int top) {
        playUntil(now);
        asked = now;
        last = decide(top);
        return last;
    }

    private int decide(int top) {
        int counted = count;
        count = 0;
        if (pieces.isEmpty() || reserve < low) return 0;
        int goal = goal(top);
        if (goal > last) {
            if (counted + 1 == calm) return last + 1;
            count = counted + 1;
            return last;
        }
        return goal < last && reserve >= high && last <= top ? last : goal;
    }

    void got(long now, long kbits) {
        playUntil(now);
        reserve += length;
        pieces.add(new Piece(kbits, now - asked));
        if (pieces.size() > 3) pieces.poll();
    }
}

// ---- The program around your class: the clock and the network. ----
public class Main {
    record Net(long at, long kbps) {}

    static final Deque<Net> net = new ArrayDeque<>(); // the present line, and those to come

    /** The ms at which a piece asked for at now has arrived whole. */
    static long arrival(long now, long kbits) {
        long bits = kbits * 1000;
        Net here = net.poll();
        while (!net.isEmpty() && net.peek().at <= now) here = net.poll();
        while (!net.isEmpty() && bits > (net.peek().at - now) * here.kbps) {
            bits -= (net.peek().at - now) * here.kbps;
            here = net.poll();
            now = here.at;
        }
        net.addFirst(here);
        return now + (bits + here.kbps - 1) / here.kbps;
    }

    static int[] numbers(String line) {
        return Arrays.stream(line.split(" ")).mapToInt(Integer::parseInt).toArray();
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        int[] s = numbers(in.readLine());
        int[] rates = numbers(in.readLine());
        Player player = new Player(rates.clone(), s[0] * 1000, s[1], s[2], s[3]);
        long now = 0;
        StringBuilder out = new StringBuilder();
        for (int i = 2; i < q; i++) {
            String[] w = in.readLine().split(" ");
            if (w[0].equals("net")) {
                net.add(new Net(Long.parseLong(w[1]), Long.parseLong(w[2])));
                continue;
            }
            now += Long.parseLong(w[1]);
            int quality = player.pick(now, Integer.parseInt(w[2]));
            out.append(now).append(' ').append(quality).append('\n');
            long kbits = (long) rates[quality] * s[0];
            now = arrival(now, kbits);
            player.got(now, kbits);
        }
        System.out.print(out);
    }
}
