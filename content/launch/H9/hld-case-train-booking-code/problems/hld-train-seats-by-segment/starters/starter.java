import java.io.*;
import java.util.*;

class Train {
    Train(int seats, int stops, int keep, int age) {
        // TODO: the settings, the seats, the tickets, the numbers shown
    }

    /** The seat's number, or 0 when no seat is free on the whole way. */
    int hold(int now, String name, int a, int b) {
        return 0;
    }

    boolean pay(int now, String name) {
        return false;
    }

    boolean cancel(int now, String name) {
        return false;
    }

    int count(int now, int a, int b) {
        return 0;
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
