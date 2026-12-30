import java.io.*;
import java.util.*;

/** One step: kind "work" has need, kind "call" has name. */
record Step(String kind, int need, String name) {}

class Handler {
    /** True when all steps were finished in time. */
    static boolean handle(Server server, int left) {
        int start = server.now();
        for (Step step : server.steps) {
            int rest = left - (server.now() - start);
            if (step.kind().equals("work")) {
                if (step.need() > rest) return false;
                server.work(step.need());
            } else {
                int given = rest - 2 * server.hop;
                if (given < 1 || !server.call(step.name(), given)) return false;
            }
        }
        return server.now() - start <= left;
    }
}

// ---- The program around your function. ----
class World {
    final int hop;
    int time = 0;
    final Map<String, Server> servers = new HashMap<>();
    List<String> seen = new ArrayList<>();

    World(int hop) {
        this.hop = hop;
    }
}

class Server {
    final int hop;
    final List<Step> steps;
    private final World world;
    private final int clock, lag;

    Server(World world, int clock, int lag, List<Step> steps) {
        this.world = world;
        this.clock = clock;
        this.lag = lag;
        this.hop = world.hop;
        this.steps = steps;
    }

    int now() {
        return world.time + clock;
    }

    void work(int need) {
        world.time += need + lag;
    }

    boolean call(String name, int given) {
        world.time += hop;
        world.seen.add(name + ":" + given);
        boolean answer = Handler.handle(world.servers.get(name), given);
        world.time += hop;
        return answer;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        World world = new World(Integer.parseInt(in.readLine().trim()));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            if (w[0].equals("server")) {
                List<Step> steps = new ArrayList<>();
                for (int k = 4; k < w.length; k++) {
                    boolean work = Character.isDigit(w[k].charAt(0));
                    steps.add(work ? new Step("work", Integer.parseInt(w[k]), null) : new Step("call", 0, w[k]));
                }
                world.servers.put(w[1], new Server(world, Integer.parseInt(w[2]), Integer.parseInt(w[3]), steps));
            } else {
                int left = Integer.parseInt(w[1]), begin = world.time;
                world.seen = new ArrayList<>(List.of(w[2] + ":" + left));
                boolean answer = Handler.handle(world.servers.get(w[2]), left);
                out.append(answer ? "ok " : "late ").append(world.time - begin);
                out.append(" ").append(String.join(" ", world.seen)).append("\n");
            }
        }
        System.out.print(out);
    }
}
