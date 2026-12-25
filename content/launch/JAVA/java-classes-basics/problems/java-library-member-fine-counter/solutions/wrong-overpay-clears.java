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

class Member {
    private final String name;
    private final int limit;
    private int books;
    private int fine;

    Member(String name, int limit) {
        this.name = name;
        this.limit = limit;
    }

    Member(String name) {
        this(name, 2);
    }

    boolean borrow() {
        if (books >= limit || fine > 0) return false;
        books++;
        return true;
    }

    boolean giveBack(int late) {
        if (books == 0) return false;
        books--;
        if (late > 3) fine += 5 * (late - 3);
        return true;
    }

    boolean pay(int amount) {
        if (amount < 1 || fine == 0) return false;
        fine = Math.max(0, fine - amount);
        return true;
    }

    @Override
    public String toString() {
        return name + " books=" + books + " fine=" + fine;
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
