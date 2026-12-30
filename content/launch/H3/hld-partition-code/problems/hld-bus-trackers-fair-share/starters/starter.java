import java.io.*;
import java.util.*;

/** A bus that was placed again, and its new server. */
record Move(String bus, String server) {}

class Balancer {
    /** The hash of the statement: a position from 0 to size - 1. */
    static int spot(String text, int size) {
        long h = 0;
        for (char c : text.toCharArray()) {
            h += c;
            h = h * h * h % size;
        }
        return (int) h;
    }

    Balancer(int size, int points, int extra) {
        // TODO: the settings, no servers, no buses
    }

    void up(String name) {
    }

    String connect(String bus) {
        return "nobody";
    }

    void close(String bus) {
    }

    List<Move> down(String name) {
        return new ArrayList<>();
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Balancer balancer = new Balancer(Integer.parseInt(s[0]), Integer.parseInt(s[1]), Integer.parseInt(s[2]));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            switch (w[0]) {
                case "up" -> balancer.up(w[1]);
                case "connect" -> out.append(w[1] + " " + balancer.connect(w[1]) + "\n");
                case "close" -> balancer.close(w[1]);
                default -> {
                    List<Move> moves = balancer.down(w[1]);
                    for (Move m : moves) out.append(m.bus() + " -> " + m.server() + "\n");
                    out.append("moved " + moves.size() + "\n");
                }
            }
        }
        System.out.print(out);
    }
}
