import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        String firstName = in.next();
        int limit = in.nextInt();
        Member first = new Member(firstName, limit);
        Member second = new Member(in.next());
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int t = in.nextInt(), m = in.nextInt(), x = in.nextInt();
            Member who = m == 1 ? first : second;
            boolean ok = t == 1 ? who.borrow() : t == 2 ? who.giveBack(x) : who.pay(x);
            out.append(ok ? "yes " : "no ").append(who).append('\n');
        }
        System.out.print(out);
    }
}

// Write the class Member here, with private fields.
class Member {
    Member(String name, int limit) {}
    Member(String name) {}
    boolean borrow() { return false; }
    boolean giveBack(int late) { return false; }
    boolean pay(int amount) { return false; }
    public String toString() { return ""; }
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
