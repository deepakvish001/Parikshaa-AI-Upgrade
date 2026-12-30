import java.io.*;
import java.util.*;

enum State { FOLLOWER, CANDIDATE, LEADER }

/** kind is "ask", "vote", "lead" or "heard"; yes has a meaning only in a vote. */
record Message(String kind, int term, boolean yes) {
    Message(String kind, int term) {
        this(kind, term, false);
    }
}

/** What survives a crash. */
class Disk {
    int term = 0;
    Integer voted = null;
}

interface Send {
    void accept(int to, Message message);
}

class Controller {
    State state = State.FOLLOWER;
    // TODO: keep what you need

    Controller(int me, int n, Disk disk, Send send) {
    }

    void wake() {
    }

    void receive(int sender, Message message) {
    }
}

// ---- The program around your class. ----
record Waiting(int source, int to, Message message) {}

public class Main {
    static final List<Waiting> sent = new ArrayList<>();

    static String words(Message m) {
        return m.kind() + " " + m.term() + (m.kind().equals("vote") ? m.yes() ? " yes" : " no" : "");
    }

    static Controller start(int i, int n, Disk disk) {
        return new Controller(i, n, disk, (to, message) -> sent.add(new Waiting(i, to, message)));
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        int n = Integer.parseInt(in.readLine().trim());
        List<Waiting> waiting = new ArrayList<>();
        Disk[] disks = new Disk[n];
        Controller[] nodes = new Controller[n];
        for (int i = 0; i < n; i++) nodes[i] = start(i, n, disks[i] = new Disk());
        StringBuilder out = new StringBuilder();
        for (int line = 1; line < q; line++) {
            String[] w = in.readLine().split(" ");
            String kind = w[0], head = kind;
            int i = Integer.parseInt(w[1]);
            sent.clear();
            if (kind.equals("wake")) {
                nodes[i].wake();
            } else if (kind.equals("crash")) {
                nodes[i] = start(i, n, disks[i]);
            } else if (waiting.isEmpty()) {
                out.append("no message\n");
                continue;
            } else {
                int place = i % waiting.size();
                Waiting m = kind.equals("copy") ? waiting.get(place) : waiting.remove(place);
                i = m.to();
                if (kind.equals("lose")) {
                    out.append("lost " + words(m.message()) + " from " + m.source() + " to " + i + "\n");
                    continue;
                }
                head = words(m.message()) + " from " + m.source();
                nodes[i].receive(m.source(), m.message());
            }
            waiting.addAll(sent);
            out.append(head + " | " + i + " " + nodes[i].state.name().toLowerCase() + " term " + disks[i].term);
            for (Waiting m : sent) out.append(" | to " + m.to() + ": " + words(m.message()));
            out.append("\n");
        }
        System.out.print(out);
    }
}
