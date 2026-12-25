import java.io.*;
import java.util.*;

interface Command {
    boolean apply(Deque<Integer> train);

    void revert(Deque<Integer> train);
}

// Write the classes Couple, Uncouple, Rotate and Controller here.
class Couple implements Command {
    Couple(int x) { }
    public boolean apply(Deque<Integer> train) { return false; }
    public void revert(Deque<Integer> train) { }
}
class Uncouple implements Command {
    public boolean apply(Deque<Integer> train) { return false; }
    public void revert(Deque<Integer> train) { }
}
class Rotate implements Command {
    public boolean apply(Deque<Integer> train) { return false; }
    public void revert(Deque<Integer> train) { }
}
class Controller {
    Controller(Deque<Integer> train) { }
    boolean run(Command c) { return false; }
    boolean undo() { return false; }
    boolean redo() { return false; }
}

public class Main {
    static String state(Deque<Integer> train) {
        if (train.isEmpty()) return "0";
        return train.size() + " " + train.peekFirst() + " " + train.peekLast();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Deque<Integer> train = new ArrayDeque<>();
        Controller yard = new Controller(train);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int op = in.nextInt();
            boolean ok;
            if (op == 1) ok = yard.run(new Couple(in.nextInt()));
            else if (op == 2) ok = yard.run(new Uncouple());
            else if (op == 3) ok = yard.run(new Rotate());
            else if (op == 4) ok = yard.undo();
            else ok = yard.redo();
            if (op >= 4) out.append(ok ? "yes " : "no ").append(state(train)).append('\n');
            else if (!ok) out.append("no\n");
        }
        out.append(state(train)).append('\n');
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
