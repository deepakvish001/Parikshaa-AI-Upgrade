import java.io.*;
import java.util.*;

class Contract {
    private final Player player;
    private final Team team;
    private final int season;
    private int fee;

    Contract(Player player, Team team, int season, int fee) {
        this.player = player;
        this.team = team;
        this.season = season;
        this.fee = fee;
    }

    Player player() { return player; }

    Team team() { return team; }

    int season() { return season; }

    int fee() { return fee; }

    boolean changeFee(int next) {
        if (team.spent(season) - fee + next > team.budget()) return false;
        fee = next;
        return true;
    }
}

class Player {
    private final String name;
    private final Map<Integer, Contract> bySeason = new TreeMap<>();

    Player(String name) { this.name = name; }

    String name() { return name; }

    Contract contractIn(int season) { return bySeason.get(season); }

    List<Contract> contracts() { return new ArrayList<>(bySeason.values()); }

    int earned() {
        int sum = 0;
        for (Contract c : bySeason.values()) sum += c.fee();
        return sum;
    }

    // only for Team
    void add(Contract contract) { bySeason.put(contract.season(), contract); }

    void remove(Contract contract) { bySeason.remove(contract.season()); }
}

class Team {
    private final String name;
    private final int budget;
    private final List<Contract> contracts = new ArrayList<>();

    Team(String name, int budget) {
        this.name = name;
        this.budget = budget;
    }

    String name() { return name; }

    int budget() { return budget; }

    String sign(Player player, int season, int fee) {
        if (player.contractIn(season) != null) return "taken";
        if (spent(season) + fee > budget) return "budget";
        Contract contract = new Contract(player, this, season, fee);
        contracts.add(contract);
        player.add(contract);
        return "ok";
    }

    boolean cancel(Player player, int season) {
        Contract contract = player.contractIn(season);
        if (contract == null || contract.team() != this) return false;
        contracts.remove(contract);
        player.remove(contract);
        return true;
    }

    List<Contract> contracts(int season) {
        List<Contract> found = new ArrayList<>();
        for (Contract c : contracts) if (c.season() == season) found.add(c);
        return found;
    }

    int spent(int season) {
        int sum = 0;
        for (Contract c : contracts(season)) sum += c.fee();
        return sum;
    }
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
