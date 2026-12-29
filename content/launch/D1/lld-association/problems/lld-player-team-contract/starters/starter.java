import java.io.*;
import java.util.*;

class Contract {
    Contract(Player player, Team team, int season, int fee) {} // TODO

    Player player() { return null; }

    Team team() { return null; }

    int season() { return 0; }

    int fee() { return 0; }

    boolean changeFee(int fee) { return false; }
}

class Player {
    Player(String name) {}

    String name() { return ""; }

    Contract contractIn(int season) { return null; }

    List<Contract> contracts() { return new ArrayList<>(); }

    int earned() { return 0; }
}

class Team {
    Team(String name, int budget) {}

    String name() { return ""; }

    int budget() { return 0; }

    String sign(Player player, int season, int fee) { return ""; }

    boolean cancel(Player player, int season) { return false; }

    List<Contract> contracts(int season) { return new ArrayList<>(); }

    int spent(int season) { return 0; }
}

// ---- The program around your classes. ----
public class Main {
    static final Map<String, Player> players = new HashMap<>();

    static Player player(String name) { return players.computeIfAbsent(name, Player::new); }

    static String row(List<String> words) { return words.isEmpty() ? "-" : String.join(" ", words); }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Team> teams = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String what = in.next(), a = in.next();
            List<String> words = new ArrayList<>();
            switch (what) {
                case "team" -> {
                    teams.put(a, new Team(a, in.nextInt()));
                    continue;
                }
                case "sign" -> out.append(teams.get(a).sign(player(in.next()), in.nextInt(), in.nextInt()));
                case "cancel" -> out.append(teams.get(a).cancel(player(in.next()), in.nextInt()) ? "yes" : "no");
                case "fee" -> {
                    Contract c = player(a).contractIn(in.nextInt());
                    int fee = in.nextInt();
                    out.append(c == null ? "none" : c.changeFee(fee) ? "yes" : "no");
                }
                case "squad" -> {
                    for (Contract c : teams.get(a).contracts(in.nextInt())) words.add(c.player().name() + ":" + c.fee());
                    out.append(row(words));
                }
                case "career" -> {
                    for (Contract c : player(a).contracts()) words.add(c.season() + ":" + c.team().name() + ":" + c.fee());
                    out.append(row(words));
                }
                case "spent" -> out.append(teams.get(a).spent(in.nextInt()));
                default -> out.append(player(a).earned());
            }
            out.append('\n');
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
