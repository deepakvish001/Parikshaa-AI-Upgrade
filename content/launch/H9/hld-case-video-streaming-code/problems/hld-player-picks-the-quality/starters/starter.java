import java.io.*;
import java.util.*;

class Player {
    Player(int[] rates, int length, int low, int high, int calm) {
        // TODO: the settings, and what the player remembers
    }

    int pick(long now, int top) {
        return 0;
    }

    void got(long now, long kbits) {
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
