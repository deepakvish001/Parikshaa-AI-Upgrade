import java.io.*;
import java.util.*;

public class Main {
    // Write Coach, AcCoach and Train here.
    static class Coach {
        long rate;
        Coach(long rate) {}
        long printed() { return 0; }
        long charged() { return 0; }
    }
    static class AcCoach extends Coach {
        long rate;
        AcCoach(long rate, long extra) { super(rate); }
    }
    static class Train {
        void add(Coach c) {}
        Coach get(int i) { return new Coach(0); }
        void reprint(int i, long v) {}
        void revise(int i, long v) {}
        long total() { return 0; }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        Train train = new Train();
        for (int i = 0; i < n; i++) {
            if (in.next().equals("C")) {
                train.add(new Coach(in.nextLong()));
            } else {
                long r = in.nextLong();
                train.add(new AcCoach(r, in.nextLong()));
            }
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("t")) {
                out.append(train.total()).append('\n');
                continue;
            }
            int i = in.nextInt();
            if (op.equals("r")) {
                train.reprint(i, in.nextLong());
            } else if (op.equals("a")) {
                train.revise(i, in.nextLong());
            } else {
                Coach c = train.get(i);
                long own = c instanceof AcCoach a ? a.rate : c.rate;
                out.append(c.rate).append(' ').append(own).append(' ')
                        .append(c.printed()).append(' ').append(c.charged()).append('\n');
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
