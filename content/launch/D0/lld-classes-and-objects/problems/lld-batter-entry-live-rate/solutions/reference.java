import java.io.*;
import java.util.*;

class BatterEntry {
    private final String name;
    private final List<Integer> balls = new ArrayList<>();

    BatterEntry(String name) { this.name = name; }

    String name() { return name; }

    void addBall(int runs) { balls.add(runs); }

    boolean correctBall(int number, int runs) {
        if (number < 1 || number > balls.size()) return false;
        balls.set(number - 1, runs);
        return true;
    }

    int runs() {
        int sum = 0;
        for (int r : balls) sum += r;
        return sum;
    }

    int balls() { return balls.size(); }

    int boundaries() {
        int found = 0;
        for (int r : balls) if (r == 4 || r == 6) found++;
        return found;
    }

    int strikeRate() { return balls.isEmpty() ? 0 : runs() * 100 / balls(); }

    boolean isFasterThan(BatterEntry other) { return strikeRate() > other.strikeRate(); }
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
