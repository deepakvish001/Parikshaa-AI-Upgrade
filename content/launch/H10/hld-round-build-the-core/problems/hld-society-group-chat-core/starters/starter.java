import java.io.*;
import java.util.*;

interface Push {
    void send(String user, String group, int number, String text);
}

class Chat {
    private final Push push;

    Chat(Push push) {
        this.push = push;
    }

    void join(String group, String user) {
        // TODO
    }

    void leave(String group, String user) {
    }

    int post(String group, String user, String id, String text) {
        return 0;
    }

    void online(String user) {
    }

    void offline(String user) {
    }

    void got(String user, String group, int number) {
    }

    void read(String user, String group, int number) {
    }

    Map<String, Integer> unread(String user) {
        return Map.of();
    }
}

// ---- The program around your class: it plays the phones and the network. ----
public class Main {
    record Sent(String user, String line) {}

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        List<Sent> pushes = new ArrayList<>();
        Chat chat = new Chat((user, group, number, text) -> pushes.add(new Sent(user, user + " " + group + " " + number + " " + text)));
        StringBuilder out = new StringBuilder();
        for (int q = Integer.parseInt(in.readLine().trim()); q > 0; q--) {
            String[] w = in.readLine().split(" ");
            switch (w[0]) {
                case "join" -> chat.join(w[1], w[2]);
                case "leave" -> chat.leave(w[1], w[2]);
                case "online" -> chat.online(w[1]);
                case "offline" -> chat.offline(w[1]);
                case "got" -> chat.got(w[1], w[2], Integer.parseInt(w[3]));
                case "read" -> chat.read(w[1], w[2], Integer.parseInt(w[3]));
                case "post" -> {
                    int number = chat.post(w[1], w[2], w[3], w[4]);
                    out.append(number == 0 ? "refused" : w[1] + " " + number).append("\n");
                    pushes.sort(Comparator.comparing(Sent::user));
                }
                default -> {
                    StringJoiner counts = new StringJoiner(" ").setEmptyValue("nothing");
                    new TreeMap<>(chat.unread(w[1])).forEach((group, count) -> counts.add(group + "=" + count));
                    out.append(w[1]).append(" ").append(counts).append("\n");
                }
            }
            for (Sent push : pushes) out.append("  to ").append(push.line()).append("\n");
            pushes.clear();
        }
        System.out.print(out);
    }
}
