import java.io.*;
import java.util.*;

class BatterEntry {
    BatterEntry(String name) {} // TODO

    String name() { return ""; }

    void addBall(int runs) {}

    boolean correctBall(int number, int runs) { return false; }

    int runs() { return 0; }

    int balls() { return 0; }

    int boundaries() { return 0; }

    int strikeRate() { return 0; }

    boolean isFasterThan(BatterEntry other) { return false; }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, BatterEntry> board = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next(), who = in.next();
            BatterEntry e = board.get(who);
            switch (command) {
                case "batter" -> board.put(who, new BatterEntry(who));
                case "ball" -> e.addBall(in.nextInt());
                case "fix" -> out.append(e.correctBall(in.nextInt(), in.nextInt()) ? "fixed\n" : "refused\n");
                case "card" -> out.append(e.name() + " " + e.runs() + " " + e.balls() + " "
                        + e.boundaries() + " " + e.strikeRate() + "\n");
                default -> out.append(e.isFasterThan(board.get(in.next())) ? "yes\n" : "no\n");
            }
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
