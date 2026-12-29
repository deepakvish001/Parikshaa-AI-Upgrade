import java.io.*;
import java.util.*;

abstract class Node {
    private final String name;
    private Folder folder = null;

    Node(String name) { this.name = name; }

    String name() { return name; }

    abstract long size();

    String path() { return folder == null ? name : folder.path() + "/" + name; }

    String moveTo(Folder target) {
        for (Node up = target; up != null; up = up.folder) if (up == this) return "loop";
        if (folder == target) return "ok";
        if (target.names().contains(name)) return "taken";
        if (folder != null) folder.letGo(this);
        target.take(this);
        folder = target;
        return "ok";
    }
}

class File extends Node {
    private final long kb;

    File(String name, long kb) {
        super(name);
        this.kb = kb;
    }

    long size() { return kb; }
}

class Folder extends Node {
    private final List<Node> nodes = new ArrayList<>();

    Folder(String name) { super(name); }

    long size() {
        long sum = 0;
        for (Node n : nodes) sum += n.size();
        return sum;
    }

    List<String> names() {
        List<String> out = new ArrayList<>();
        for (Node n : nodes) out.add(n.name());
        return out;
    }

    void take(Node node) { nodes.add(node); }

    void letGo(Node node) { nodes.remove(node); }
}

// ---- The program around your classes. ----
class LogFile extends Node {
    long kb;

    LogFile(String name, long kb) {
        super(name);
        this.kb = kb;
    }

    long size() { return kb; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Node> nodes = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), key = in.next();
            switch (name) {
                case "file" -> nodes.put(key, new File(in.next(), in.nextLong()));
                case "folder" -> nodes.put(key, new Folder(in.next()));
                case "log" -> nodes.put(key, new LogFile(in.next(), in.nextLong()));
                case "move" -> out.append(nodes.get(key).moveTo((Folder) nodes.get(in.next()))).append('\n');
                case "size" -> out.append(nodes.get(key).size()).append('\n');
                case "path" -> out.append(nodes.get(key).path()).append('\n');
                case "names" -> {
                    Folder folder = (Folder) nodes.get(key);
                    folder.names().clear();
                    String names = String.join(" ", folder.names());
                    out.append(names.isEmpty() ? "-" : names).append('\n');
                }
                default -> ((LogFile) nodes.get(key)).kb += in.nextLong();
            }
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
