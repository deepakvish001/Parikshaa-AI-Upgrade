import java.io.*;
import java.util.*;

/** What a node holds of one book. */
record Copy(int version, String shelf) {}

/** One node. The program takes it down and up again, and counts the calls. */
class Node {
    static int calls = 0;
    boolean up = true;
    private final Map<String, Copy> copies = new HashMap<>();

    /** Stores the copy; false when the node is down. */
    boolean put(String book, int version, String shelf) {
        calls++;
        if (up) copies.put(book, new Copy(version, shelf));
        return up;
    }

    /** The node's copy, version 0 and shelf "-" when it never got the book, or null when the node is down. */
    Copy get(String book) {
        calls++;
        return up ? copies.getOrDefault(book, new Copy(0, "-")) : null;
    }
}

class Shelves {
    Shelves(List<Node> nodes, int w, int r) {
        // TODO: keep what you need
    }

    boolean write(String book, int version, String shelf) {
        return false;
    }

    Copy read(String book, int start) {
        return null;
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        List<Node> nodes = new ArrayList<>();
        for (int i = 0; i < Integer.parseInt(s[0]); i++) nodes.add(new Node());
        Shelves shelves = new Shelves(nodes, Integer.parseInt(s[1]), Integer.parseInt(s[2]));
        int version = 0;
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            Node.calls = 0;
            if (w[0].equals("down") || w[0].equals("up")) {
                nodes.get(Integer.parseInt(w[1])).up = w[0].equals("up");
                continue;
            }
            if (w[0].equals("write")) {
                version++;
                boolean ok = shelves.write(w[1], version, w[2]);
                out.append(ok ? "stored" : "failed").append(" v" + version);
            } else {
                Copy copy = shelves.read(w[1], Integer.parseInt(w[2]));
                out.append(copy == null ? "no quorum" : copy.shelf() + " v" + copy.version());
            }
            out.append(" calls " + Node.calls + "\n");
        }
        System.out.print(out);
    }
}
