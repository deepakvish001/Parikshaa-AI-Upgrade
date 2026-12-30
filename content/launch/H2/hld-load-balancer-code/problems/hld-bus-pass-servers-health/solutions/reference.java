import java.io.*;
import java.util.*;

class Healthy {
    private static class Server {
        boolean inside = true;
        int against = 0; // answers in a row that speak against its state
    }

    private final List<String> names;
    private final int n, m;
    private final Map<String, Server> servers = new HashMap<>();
    private int turn = 0;

    Healthy(List<String> names, int n, int m) {
        this.names = names;
        this.n = n;
        this.m = m;
        for (String name : names) servers.put(name, new Server());
    }

    void check(String name, boolean ok) {
        Server server = servers.get(name);
        if (ok == server.inside) {
            server.against = 0;
            return;
        }
        server.against++;
        if (server.against == (server.inside ? n : m)) {
            server.inside = !server.inside;
            server.against = 0;
        }
    }

    String pick() {
        boolean nobody = servers.values().stream().noneMatch(server -> server.inside);
        int place = turn;
        while (!nobody && !servers.get(names.get(place)).inside) place = (place + 1) % names.size();
        turn = (place + 1) % names.size();
        return names.get(place);
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        List<String> first = List.of(in.readLine().split(" "));
        Healthy servers = new Healthy(first.subList(2, first.size()), Integer.parseInt(first.get(0)), Integer.parseInt(first.get(1)));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] word = in.readLine().split(" ");
            if (word[0].equals("pass")) out.append(servers.pick()).append('\n');
            else servers.check(word[1], word[0].equals("good"));
        }
        System.out.print(out);
    }
}
