import java.io.*;
import java.util.*;

class Stock {
    private static class Hold {
        final int end, buyer;

        Hold(int end, int buyer) {
            this.end = end;
            this.buyer = buyer;
        }
    }

    private final int total, k, keep, pace;
    private final int[] lamps, second, handed; // for each bucket; handed counts within its second
    private final Map<Integer, Hold> holds = new HashMap<>();
    private final Deque<Hold> line = new ArrayDeque<>(); // every hold made, the oldest first
    private final Set<Integer> paid = new HashSet<>();

    Stock(int total, int k, int keep, int pace) {
        this.total = total;
        this.k = k;
        this.keep = keep;
        this.pace = pace;
        lamps = new int[k];
        second = new int[k];
        handed = new int[k];
        for (int i = 0; i < k; i++) lamps[i] = total / k + (i < total % k ? 1 : 0);
    }

    private void giveBack(int buyer) {
        holds.remove(buyer);
        lamps[buyer % k]++;
    }

    /** Give back every hold that has run out; one that is no longer the buyer's hold is only dropped. */
    private void sweep(int now) {
        while (!line.isEmpty() && line.peek().end <= now) {
            Hold hold = line.poll();
            if (holds.get(hold.buyer) == hold) giveBack(hold.buyer);
        }
    }

    private void refill(int home) {
        int source = 0;
        for (int i = 1; i < k; i++) if (lamps[i] > lamps[source]) source = i;
        int moved = (lamps[source] + 1) / 2;
        lamps[source] -= moved;
        lamps[home] += moved;
    }

    String hold(int now, int buyer) {
        sweep(now);
        if (holds.containsKey(buyer) || paid.contains(buyer)) return "again";
        if (paid.size() == total) return "sold out";
        if (paid.size() + holds.size() == total) return "wait";
        int home = buyer % k;
        if (second[home] != now) {
            second[home] = now;
            handed[home] = 0;
        }
        if (handed[home] == pace) return "busy";
        if (lamps[home] == 0) refill(home);
        lamps[home]--;
        handed[home]++;
        Hold hold = new Hold(now + keep, buyer);
        holds.put(buyer, hold);
        line.add(hold);
        return "held";
    }

    String pay(int now, int buyer) {
        sweep(now);
        if (paid.contains(buyer)) return "again";
        if (holds.remove(buyer) == null) return "no hold";
        paid.add(buyer);
        return "paid";
    }

    String cancel(int now, int buyer) {
        sweep(now);
        if (!holds.containsKey(buyer)) return "no hold";
        giveBack(buyer);
        return "freed";
    }

    int[] free(int now) {
        sweep(now);
        return lamps.clone();
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Stock stock = new Stock(Integer.parseInt(s[0]), Integer.parseInt(s[1]), Integer.parseInt(s[2]), Integer.parseInt(s[3]));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int now = Integer.parseInt(w[1]);
            if (w[0].equals("free")) {
                out.append("free");
                for (int lamps : stock.free(now)) out.append(" ").append(lamps);
                out.append("\n");
                continue;
            }
            int buyer = Integer.parseInt(w[2]);
            String answer = switch (w[0]) {
                case "hold" -> stock.hold(now, buyer);
                case "pay" -> stock.pay(now, buyer);
                default -> stock.cancel(now, buyer);
            };
            out.append(buyer + " " + answer + "\n");
        }
        System.out.print(out);
    }
}
