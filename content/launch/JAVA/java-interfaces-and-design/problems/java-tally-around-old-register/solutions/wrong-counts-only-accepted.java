import java.io.*;
import java.util.*;

class Register {
    private final Set<Integer> rolls = new HashSet<>();

    public boolean add(int roll) { return rolls.add(roll); }

    public int addAll(int[] more) {
        int added = 0;
        for (int roll : more) if (add(roll)) added++;
        return added;
    }

    public boolean remove(int roll) { return rolls.remove(roll); }

    public int size() { return rolls.size(); }

    public boolean has(int roll) { return rolls.contains(roll); }
}

class TallyRegister {
    private final Register inner;
    private int tries;

    TallyRegister(Register old) {
        inner = old;
    }

    boolean add(int roll) {
        boolean ok = inner.add(roll);
        if (ok) tries++;
        return ok;
    }

    int addAll(int[] rolls) {
        int added = inner.addAll(rolls);
        tries += added;
        return added;
    }

    boolean remove(int roll) {
        return inner.remove(roll);
    }

    int size() {
        return inner.size();
    }

    int tries() {
        return tries;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int q = in.nextInt();
        Register old = new Register();
        for (int i = 0; i < m; i++) old.add(in.nextInt());
        TallyRegister tally = new TallyRegister(old);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("add")) {
                out.append(tally.add(in.nextInt()) ? "yes" : "no");
            } else if (op.equals("remove")) {
                out.append(tally.remove(in.nextInt()) ? "yes" : "no");
            } else {
                int[] rolls = new int[in.nextInt()];
                for (int i = 0; i < rolls.length; i++) rolls[i] = in.nextInt();
                out.append(tally.addAll(rolls));
            }
            out.append(' ').append(tally.size()).append(' ').append(tally.tries());
            out.append(' ').append(old.size()).append('\n');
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
