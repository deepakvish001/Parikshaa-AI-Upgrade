import java.io.*;
import java.util.*;

interface Command {
    boolean apply(Deque<Integer> train);

    void revert(Deque<Integer> train);
}

class Couple implements Command {
    private final int x;

    Couple(int x) {
        this.x = x;
    }

    public boolean apply(Deque<Integer> train) {
        train.addLast(x);
        return true;
    }

    public void revert(Deque<Integer> train) {
        train.removeLast();
    }
}

class Uncouple implements Command {
    private int removed;

    public boolean apply(Deque<Integer> train) {
        if (train.isEmpty()) return false;
        removed = train.removeLast();
        return true;
    }

    public void revert(Deque<Integer> train) {
        train.addLast(removed);
    }
}

class Rotate implements Command {
    public boolean apply(Deque<Integer> train) {
        if (train.isEmpty()) return false;
        train.addLast(train.removeFirst());
        return true;
    }

    public void revert(Deque<Integer> train) {
        train.addFirst(train.removeLast());
    }
}

class Controller {
    private final Deque<Integer> train;
    private final Deque<Command> done = new ArrayDeque<>();
    private final Deque<Command> back = new ArrayDeque<>();

    Controller(Deque<Integer> train) {
        this.train = train;
    }

    boolean run(Command c) {
        if (!c.apply(train)) return false;
        done.push(c);
        back.clear();
        return true;
    }

    boolean undo() {
        if (done.isEmpty()) return false;
        Command c = done.pop();
        train.clear();
        for (Iterator<Command> it = done.descendingIterator(); it.hasNext(); ) it.next().apply(train);
        back.push(c);
        return true;
    }

    boolean redo() {
        if (back.isEmpty()) return false;
        Command c = back.pop();
        c.apply(train);
        done.push(c);
        return true;
    }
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
