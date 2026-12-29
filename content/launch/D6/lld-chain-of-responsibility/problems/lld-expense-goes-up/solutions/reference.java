import java.io.*;
import java.util.*;

interface Approver {
    String approve(long amount);
}

class Officer implements Approver {
    private final String name;
    private final long limit;
    private Approver next = null;
    private boolean away = false;
    private long signed = 0;

    Officer(String name, long limit) {
        this.name = name;
        this.limit = limit;
    }

    void setNext(Approver next) { this.next = next; }

    void setAway(boolean away) { this.away = away; }

    public String approve(long amount) {
        if (!away && amount <= limit) {
            signed += amount;
            return name;
        }
        return next == null ? "nobody" : next.approve(amount);
    }

    long total() { return signed; }
}

// ---- The program around your class. ----
class Board implements Approver {
    private final String name;
    private final long step;

    Board(String name, long step) {
        this.name = name;
        this.step = step;
    }

    public String approve(long amount) { return amount % step == 0 ? name : "nobody"; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Officer> officers = new HashMap<>();
        Map<String, Approver> all = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String word = in.next(), name = in.next();
            switch (word) {
                case "officer" -> {
                    officers.put(name, new Officer(name, in.nextLong()));
                    all.put(name, officers.get(name));
                }
                case "board" -> all.put(name, new Board(name, in.nextLong()));
                case "next" -> officers.get(name).setNext(all.get(in.next()));
                case "away" -> officers.get(name).setAway(true);
                case "back" -> officers.get(name).setAway(false);
                case "claim" -> out.append(officers.get(name).approve(in.nextLong())).append('\n');
                default -> out.append(officers.get(name).total()).append('\n');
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
