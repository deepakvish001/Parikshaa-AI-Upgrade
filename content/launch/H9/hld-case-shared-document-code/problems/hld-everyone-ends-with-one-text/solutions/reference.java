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
        if (a.kind().equals("none") || b.kind().equals("none")) return a;
        boolean deletes = a.kind().equals("del");
        if (b.kind().equals("ins")) {
            boolean before = b.pos() < a.pos() || (b.pos() == a.pos() && (deletes || b.phone() < a.phone()));
            return before ? moved(a, b.text().length()) : a;
        }
        if (b.pos() < a.pos()) return moved(a, -1);
        if (b.pos() == a.pos() && deletes) return new Change(a.phone(), "none", 0, "");
        return a;
    }

    private static Change moved(Change a, int by) {
        return new Change(a.phone(), a.kind(), a.pos() + by, a.text());
    }
}

class Server {
    String text;
    private final List<Change> placed = new ArrayList<>();

    Server(String text) {
        this.text = text;
    }

    Change place(int seen, Change change) {
        for (Change earlier : placed.subList(seen, placed.size())) change = Changes.transform(change, earlier);
        placed.add(change);
        text = Changes.apply(text, change);
        return change;
    }
}

class Phone {
    final int number;
    String text;
    private final List<Change> waiting = new ArrayList<>(); // each one fits the server's text plus the ones before it
    private int seen = 0;
    private boolean sent = false; // the first waiting change is on its way

    Phone(int number, String text) {
        this.number = number;
        this.text = text;
    }

    void local(Change change) {
        text = Changes.apply(text, change);
        waiting.add(change);
    }

    Message next() {
        if (sent || waiting.isEmpty()) return null;
        sent = true;
        return new Message(seen, waiting.get(0));
    }

    void arrived(Change change) {
        seen++;
        if (change.phone() == number) {
            waiting.remove(0);
            sent = false;
            return;
        }
        for (int i = 0; i < waiting.size(); i++) {
            Change mine = waiting.get(i);
            waiting.set(i, Changes.transform(mine, change));
            change = Changes.transform(change, mine);
        }
        text = Changes.apply(text, change);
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
