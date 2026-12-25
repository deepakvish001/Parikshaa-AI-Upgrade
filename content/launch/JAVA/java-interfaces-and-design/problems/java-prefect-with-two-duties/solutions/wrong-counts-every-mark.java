import java.io.*;
import java.util.*;

class Today {
    static String gate;
    static String room;
}

interface Ringer {
    int ring();

    default String duty() { return "bell@" + Today.gate; }
}

interface Keeper {
    boolean mark(int roll);

    int present();

    default String duty() { return "register@" + Today.room; }
}

class Prefect implements Ringer, Keeper {
    private int rings;
    private final Set<Integer> rolls = new HashSet<>();

    public int ring() {
        rings++;
        return rings;
    }

    private int marks;

    public boolean mark(int roll) {
        marks++;
        return rolls.add(roll);
    }

    public int present() {
        return marks;
    }

    @Override
    public String duty() {
        return Ringer.super.duty() + "+" + Keeper.super.duty();
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Today.gate = in.next();
        Today.room = in.next();
        Prefect[] both = { new Prefect(), new Prefect() };
        Ringer[] ringers = { both[0], both[1] };
        Keeper[] keepers = { both[0], both[1] };
        int[] rung = new int[2];
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            int p = in.nextInt() - 1;
            if (op.equals("R")) {
                rung[p] = ringers[p].ring();
                out.append(rung[p]);
            } else if (op.equals("M")) {
                boolean fresh = keepers[p].mark(in.nextInt());
                out.append(fresh ? "new " : "again ").append(keepers[p].present());
            } else {
                out.append(both[p].duty()).append(' ').append(rung[p]);
                out.append(' ').append(keepers[p].present());
            }
            out.append('\n');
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
