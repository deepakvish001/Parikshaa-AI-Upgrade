import java.io.*;
import java.util.*;

enum Status { SCHEDULED, PLAYING, EXTRA_TIME, SHOOTOUT, FINISHED, ABANDONED }

class Match {
    Match(String home, String away, boolean knockout) {} // TODO

    Status status() { return Status.SCHEDULED; }

    List<Status> allowed() { return new ArrayList<>(); }

    boolean moveTo(Status status) { return false; }

    boolean goal(String team) { return false; }

    boolean cancelGoal(String team) { return false; }

    String score() { return "0-0"; }

    String shootout() { return "0-0"; }

    String winner() { return "-"; }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Match> matches = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next(), id = in.next();
            Match match = matches.get(id);
            switch (command) {
                case "league", "knockout" ->
                    matches.put(id, new Match(in.next(), in.next(), command.equals("knockout")));
                case "show" -> out.append(match.status()).append(' ').append(match.score()).append(' ')
                    .append(match.shootout()).append(' ').append(match.winner()).append('\n');
                case "allowed" -> {
                    List<Status> got = match.allowed();
                    StringJoiner words = new StringJoiner(" ").setEmptyValue("-");
                    for (Status s : got) words.add(s.name());
                    out.append(words).append('\n');
                    got.clear();
                }
                case "move" -> out.append(match.moveTo(Status.valueOf(in.next())) ? "yes\n" : "no\n");
                case "goal" -> out.append(match.goal(in.next()) ? "yes\n" : "no\n");
                default -> out.append(match.cancelGoal(in.next()) ? "yes\n" : "no\n");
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
