import java.io.*;
import java.util.*;

/** Given: the two providers. send is true if provider "A" or "B" took the message. */
interface Providers {
    boolean send(String provider, String id);
}

/** A message that was dropped, and why. */
record Drop(String id, String reason) {}

class Desk {
    Desk(int cap, int life, Providers providers) {
        // TODO: keep the settings and what the desk must remember
    }

    void choose(String user, boolean on, int start, int end) {
    }

    boolean take(int now, String id, String user, String kind) {
        return true;
    }

    List<Drop> run(int now, int room) {
        return new ArrayList<>();
    }
}

// ---- The program around your class. ----
public class Main {
    static int num(String word) {
        return Integer.parseInt(word);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = num(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Set<String> broken = new HashSet<>();
        StringBuilder out = new StringBuilder();
        Desk desk = new Desk(num(s[0]), num(s[1]), (provider, id) -> {
            if (broken.contains(provider)) return false;
            out.append(id + " sent " + provider + "\n");
            return true;
        });
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            switch (w[0]) {
                case "choose" -> desk.choose(w[1], w[2].equals("on"), num(w[3]), num(w[4]));
                case "take" -> out.append(w[2]).append(desk.take(num(w[1]), w[2], w[3], w[4]) ? " queued\n" : " repeat\n");
                case "run" -> {
                    out.append("run " + w[1] + "\n");
                    for (Drop drop : desk.run(num(w[1]), num(w[2]))) out.append(drop.id() + " dropped " + drop.reason() + "\n");
                }
                case "down" -> broken.add(w[1]);
                default -> broken.remove(w[1]);
            }
        }
        System.out.print(out);
    }
}
