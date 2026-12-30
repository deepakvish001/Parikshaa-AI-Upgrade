import java.io.*;
import java.util.*;

record Server(String name, int weight) {}

class Weighted {
    private final List<String> names = new ArrayList<>();
    private final int[] weights, scores;

    Weighted(List<Server> servers) {
        weights = new int[servers.size()];
        scores = new int[servers.size()];
        for (Server server : servers) {
            weights[names.size()] = server.weight();
            names.add(server.name());
        }
    }

    String pick() {
        int total = Arrays.stream(weights).sum();
        if (total == 0) return null;
        int best = 0;
        for (int i = 0; i < weights.length; i++) {
            scores[i] += weights[i];
            if (scores[i] > scores[best]) best = i;
        }
        scores[best] -= total;
        return names.get(best);
    }

    void change(String name, int weight) {
        weights[names.indexOf(name)] = weight;
        Arrays.fill(scores, 0);
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] words = in.readLine().split(" ");
        List<Server> servers = new ArrayList<>();
        for (int i = 0; i < words.length; i += 2) servers.add(new Server(words[i], Integer.parseInt(words[i + 1])));
        Weighted balancer = new Weighted(servers);
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] word = in.readLine().split(" ");
            if (word[0].equals("weight")) {
                balancer.change(word[1], Integer.parseInt(word[2]));
                continue;
            }
            StringJoiner names = new StringJoiner(" ");
            for (int k = Integer.parseInt(word[1]); k > 0; k--) {
                String name = balancer.pick();
                names.add(name == null ? "none" : name);
            }
            out.append(names).append('\n');
        }
        System.out.print(out);
    }
}
