import java.io.*;
import java.util.*;

class Healthy {
    Healthy(List<String> names, int n, int m) {
        // TODO: the turn, and what you know of each server
    }

    void check(String name, boolean ok) {
    }

    String pick() {
        return null;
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
