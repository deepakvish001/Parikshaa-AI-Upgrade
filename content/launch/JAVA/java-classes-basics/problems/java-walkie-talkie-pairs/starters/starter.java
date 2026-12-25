import java.io.*;
import java.util.*;

public class Main {
    static int number(Actor a) {
        return a == null ? 0 : a.id();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        Actor[] crew = new Actor[n + 1];
        for (int i = 1; i <= n; i++) crew[i] = new Actor(i);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int op = in.nextInt();
            Actor a = crew[in.nextInt()];
            if (op == 1) {
                Actor b = crew[in.nextInt()];
                a.pair(b);
                out.append(number(a.partner())).append(' ').append(number(b.partner()));
            } else if (op == 2) {
                Actor old = a.partner();
                a.leave();
                out.append(number(a.partner())).append(' ').append(old == null ? 0 : number(old.partner()));
            } else if (a.speak()) {
                out.append(a.partner().id()).append(' ').append(a.partner().heard());
            } else {
                out.append("silent");
            }
            out.append('\n');
        }
        for (int i = 1; i <= n; i++) out.append(number(crew[i].partner())).append(i < n ? " " : "\n");
        for (int i = 1; i <= n; i++) out.append(crew[i].heard()).append(i < n ? " " : "\n");
        System.out.print(out);
    }
}

// Write the class Actor here.
class Actor {
    Actor(int id) {}
    int id() { return 0; }
    Actor partner() { return null; }
    void pair(Actor other) {}
    void leave() {}
    boolean speak() { return false; }
    int heard() { return 0; }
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
