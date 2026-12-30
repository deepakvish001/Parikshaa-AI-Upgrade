import java.io.*;
import java.util.*;

/** An account that changes its owner, with the server before and after. */
record Move(String key, String from, String to) {}

class Ring {
    /** The hash of the statement: a position from 0 to size - 1. */
    static int spot(String text, int size) {
        long h = 0;
        for (char c : text.toCharArray()) {
            h += c;
            h = h * h * h % size;
        }
        return (int) h;
    }

    Ring(int size, int points) {
        // TODO: an empty circle, no accounts
    }

    List<Move> join(String name) {
        return new ArrayList<>();
    }

    List<Move> leave(String name) {
        return new ArrayList<>();
    }

    String put(String key) {
        return "nobody";
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Ring ring = new Ring(Integer.parseInt(s[0]), Integer.parseInt(s[1]));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            if (w[0].equals("put")) {
                out.append(w[1] + " " + ring.put(w[1]) + "\n");
                continue;
            }
            List<Move> moves = w[0].equals("join") ? ring.join(w[1]) : ring.leave(w[1]);
            for (Move m : moves) out.append(m.key() + " " + m.from() + " -> " + m.to() + "\n");
            out.append("moved " + moves.size() + "\n");
        }
        System.out.print(out);
    }
}
