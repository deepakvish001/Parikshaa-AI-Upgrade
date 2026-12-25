import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        TicketLine[] lines = { new TicketLine(), new TicketLine() };
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            int w = in.nextInt() - 1;
            if (op.equals("join")) lines[w].join(in.next());
            else if (op.equals("serve")) out.append(lines[w].serve()).append('\n');
            else if (op.equals("front")) out.append(lines[w].front()).append('\n');
            else if (op.equals("skip")) out.append(lines[w].skip()).append('\n');
            else if (op.equals("close")) out.append(lines[w].closeInto(lines[1 - w])).append('\n');
            else out.append(lines[w].listing()).append('\n');
        }
        System.out.print(out);
    }
}

class TicketLine {
    private final ArrayDeque<String> people = new ArrayDeque<>();

    void join(String name) {
        people.addLast(name);
    }

    String serve() {
        return people.isEmpty() ? "-" : people.pollFirst();
    }

    String front() {
        return people.isEmpty() ? "-" : people.peekFirst();
    }

    String skip() {
        if (people.isEmpty()) return "-";
        String name = people.pollFirst();
        people.addLast(name);
        return name;
    }

    int closeInto(TicketLine other) {
        int moved = 0;
        while (!people.isEmpty()) {
            other.join(people.pollFirst());
            moved++;
        }
        return moved;
    }

    String listing() {
        return people.isEmpty() ? "-" : String.join(" ", people);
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
