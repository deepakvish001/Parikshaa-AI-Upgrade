import java.io.*;
import java.util.*;

class Train {
    private static class Ticket {
        final int seat, a, b, end;
        boolean paid = false;

        Ticket(int seat, int a, int b, int end) {
            this.seat = seat;
            this.a = a;
            this.b = b;
            this.end = end;
        }
    }

    private record Hold(String name, Ticket ticket) {}
    private record Shown(int when, int number) {}

    private final int keep, age;
    private final boolean[][] taken; // taken[s][p]: part p (stop p to p + 1) of seat s + 1
    private final Map<String, Ticket> tickets = new HashMap<>();
    private final Deque<Hold> holds = new ArrayDeque<>(); // in the order they were made, so in the order they end
    private final Shown[][] shown; // read by count alone

    Train(int seats, int stops, int keep, int age) {
        this.keep = keep;
        this.age = age;
        taken = new boolean[seats][stops - 1];
        shown = new Shown[stops][stops];
    }

    /** Take away every hold that is over by now. */
    private void clear(int now) {
        while (!holds.isEmpty() && holds.peek().ticket.end <= now) {
            Hold old = holds.poll();
            if (tickets.get(old.name) == old.ticket && !old.ticket.paid) release(old.name);
        }
    }

    private void release(String name) {
        Ticket t = tickets.remove(name);
        Arrays.fill(taken[t.seat], t.a, t.b, false);
    }

    private boolean isFree(int seat, int a, int b) {
        for (int p = a; p < b; p++) if (taken[seat][p]) return false;
        return true;
    }

    private int stretch(int seat, int a, int b) {
        boolean[] row = taken[seat];
        while (a > 0 && !row[a - 1]) a--;
        while (b < row.length && !row[b]) b++;
        return b - a;
    }

    int hold(int now, String name, int a, int b) {
        clear(now);
        if (tickets.containsKey(name)) return tickets.get(name).seat + 1;
        int best = -1, shortest = Integer.MAX_VALUE;
        for (int s = 0; s < taken.length; s++) {
            if (isFree(s, a, b) && stretch(s, a, b) < shortest) {
                best = s;
                shortest = stretch(s, a, b);
            }
        }
        if (best < 0) return 0;
        Arrays.fill(taken[best], a, b, true);
        Ticket ticket = new Ticket(best, a, b, now + keep);
        tickets.put(name, ticket);
        holds.add(new Hold(name, ticket));
        return best + 1;
    }

    boolean pay(int now, String name) {
        clear(now);
        if (!tickets.containsKey(name)) return false;
        tickets.get(name).paid = true;
        return true;
    }

    boolean cancel(int now, String name) {
        clear(now);
        if (!tickets.containsKey(name)) return false;
        release(name);
        return true;
    }

    int count(int now, int a, int b) {
        clear(now);
        if (shown[a][b] == null || now >= shown[a][b].when + age) {
            int number = 0;
            for (int s = 0; s < taken.length; s++) if (isFree(s, a, b)) number++;
            shown[a][b] = new Shown(now, number);
        }
        return shown[a][b].number;
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        int[] s = Arrays.stream(in.readLine().split(" ")).mapToInt(Integer::parseInt).toArray();
        Train train = new Train(s[0], s[1], s[2], s[3]);
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int now = Integer.parseInt(w[1]);
            switch (w[0]) {
                case "hold" -> {
                    int seat = train.hold(now, w[2], Integer.parseInt(w[3]), Integer.parseInt(w[4]));
                    out.append(w[2]).append(seat == 0 ? " none" : " seat " + seat);
                }
                case "pay" -> out.append(w[2]).append(train.pay(now, w[2]) ? " paid" : " refund");
                case "cancel" -> out.append(w[2]).append(train.cancel(now, w[2]) ? " back" : " nothing");
                default -> out.append(w[2] + "-" + w[3] + " free " + train.count(now, Integer.parseInt(w[2]), Integer.parseInt(w[3])));
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}
