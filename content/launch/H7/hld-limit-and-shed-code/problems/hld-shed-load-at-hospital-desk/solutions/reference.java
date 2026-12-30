import java.io.*;
import java.util.*;

class Desk {
    private record Request(int since, String name) {}

    private final int size, patience;
    private final List<Deque<Request>> lines = new ArrayList<>(); // one for each level, the most important first

    Desk(int size, int patience) {
        this.size = size;
        this.patience = patience;
        for (int level = 1; level <= 5; level++) lines.add(new ArrayDeque<>());
    }

    /** In each line the oldest is in front, so the search stops at the first that still waits. */
    private void clear(int now) {
        for (Deque<Request> line : lines)
            while (!line.isEmpty() && now - line.peekFirst().since() > patience) line.pollFirst();
    }

    String add(int now, String name, int level) {
        clear(now);
        lines.get(level - 1).addLast(new Request(now, name));
        int held = 0;
        for (Deque<Request> line : lines) held += line.size();
        if (held <= size) return null;
        int last = 4;
        while (lines.get(last).isEmpty()) last--;
        return lines.get(last).pollLast().name();
    }

    String take(int now) {
        clear(now);
        for (Deque<Request> line : lines) if (!line.isEmpty()) return line.pollFirst().name();
        return null;
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Desk desk = new Desk(Integer.parseInt(s[0]), Integer.parseInt(s[1]));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int now = Integer.parseInt(w[1]);
            if (w[0].equals("add")) {
                String name = desk.add(now, w[2], Integer.parseInt(w[3]));
                out.append(name == null ? "kept all" : "dropped " + name).append("\n");
            } else {
                String name = desk.take(now);
                out.append(name == null ? "idle" : "doing " + name).append("\n");
            }
        }
        System.out.print(out);
    }
}
