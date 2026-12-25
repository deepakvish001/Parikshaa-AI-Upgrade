import java.io.*;
import java.util.*;

public class Main {
    static class Coach {
        long rate;

        Coach(long rate) {
            this.rate = rate;
        }

        long printed() {
            return rate;
        }

        long charged() {
            return rate;
        }
    }

    static class AcCoach extends Coach {
        long rate;

        AcCoach(long rate, long extra) {
            super(rate);
            this.rate = rate + extra;
        }

        @Override
        long charged() {
            return rate;
        }
    }

    static class Train {
        private final java.util.LinkedList<Coach> coaches = new java.util.LinkedList<>();
        private long sum;

        void add(Coach c) {
            coaches.add(c);
            sum += c.charged();
        }

        Coach get(int i) {
            return coaches.get(i - 1);
        }

        void reprint(int i, long v) {
            Coach c = get(i);
            long before = c.charged();
            c.rate = v;
            sum += c.charged() - before;
        }

        void revise(int i, long v) {
            if (get(i) instanceof AcCoach a) {
                sum += v - a.rate;
                a.rate = v;
            }
        }

        long total() {
            long s = 0;
            for (int i = 0; i < coaches.size(); i++) s += coaches.get(i).charged();
            return s + (sum - s);
        }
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
