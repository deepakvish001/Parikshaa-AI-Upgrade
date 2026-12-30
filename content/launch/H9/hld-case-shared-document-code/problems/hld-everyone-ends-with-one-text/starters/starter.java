import java.io.*;
import java.util.*;

/** What one phone changed. kind is "ins", "del" or "none". */
record Change(int phone, String kind, int pos, String text) {}

/** What a phone sends to the server. */
record Message(int seen, Change change) {}

class Changes {
    /** Given: the text after the change. */
    static String apply(String text, Change change) {
        int pos = change.pos();
        return switch (change.kind()) {
            case "ins" -> text.substring(0, pos) + change.text() + text.substring(pos);
            case "del" -> text.substring(0, pos) + text.substring(pos + 1);
            default -> text;
        };
    }

    static Change transform(Change a, Change b) {
        // TODO: a, rewritten for the text in which b is already done
        return a;
    }
}

class Server {
    String text;

    Server(String text) {
        this.text = text;
    }

    Change place(int seen, Change change) {
        return change;
    }
}

class Phone {
    final int number;
    String text;

    Phone(int number, String text) {
        this.number = number;
        this.text = text;
    }

    void local(Change change) {
    }

    Message next() {
        return null;
    }

    void arrived(Change change) {
    }
}

// ---- The program around your code: the teachers and the network. ----
public class Main {
    static Server server;
    static Phone[] phones;
    static final List<Change> placed = new ArrayList<>(); // what the server returned, in its order
    static int[] got; // how many of them each phone has received

    static boolean up(int i) {
        Message message = phones[i].next();
        if (message == null) return false;
        placed.add(server.place(message.seen(), message.change()));
        return true;
    }

    static void down(int i, int k) {
        int end = Math.min(placed.size(), got[i] + k);
        while (got[i] < end) phones[i].arrived(placed.get(got[i]++));
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        String start = s[1].equals("-") ? "" : s[1];
        server = new Server(start);
        phones = new Phone[Integer.parseInt(s[0])];
        for (int i = 0; i < phones.length; i++) phones[i] = new Phone(i + 1, start);
        got = new int[phones.length];

        StringBuilder out = new StringBuilder();
        for (int line = 1; line < q; line++) {
            String[] w = in.readLine().split(" ");
            int i = Integer.parseInt(w[1]) - 1;
            int size = phones[i].text.length();
            switch (w[0]) {
                case "ins" -> phones[i].local(new Change(i + 1, "ins", Integer.parseInt(w[2]) % (size + 1), w[3]));
                case "del" -> {
                    if (size > 0) phones[i].local(new Change(i + 1, "del", Integer.parseInt(w[2]) % size, ""));
                }
                case "up" -> out.append(up(i) ? "[" + server.text + "]\n" : "phone " + (i + 1) + " sends nothing\n");
                default -> {
                    down(i, Integer.parseInt(w[2]));
                    out.append("[" + phones[i].text + "]\n");
                }
            }
        }
        for (int round = 0; round <= q; round++) { // enough rounds to send and deliver all that is left
            for (int i = 0; i < phones.length; i++) {
                up(i);
                down(i, placed.size());
            }
        }
        out.append("final\n[" + server.text + "]\n");
        for (Phone phone : phones) out.append("[" + phone.text + "]\n");
        System.out.print(out);
    }
}
