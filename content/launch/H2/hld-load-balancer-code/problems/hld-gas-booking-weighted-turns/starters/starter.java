import java.io.*;
import java.util.*;

record Server(String name, int weight) {}

class Weighted {
    Weighted(List<Server> servers) {
        // TODO: the weights, and a score for each server
    }

    String pick() {
        return null;
    }

    void change(String name, int weight) {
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
