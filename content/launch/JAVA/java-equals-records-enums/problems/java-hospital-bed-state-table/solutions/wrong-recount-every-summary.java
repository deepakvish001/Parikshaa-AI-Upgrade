import java.io.*;
import java.util.*;

enum BedState {
    FREE(0) {
        BedState next(char e) {
            return e == 'b' ? BOOKED : e == 'a' ? OCCUPIED : this;
        }
    },
    BOOKED(30) {
        BedState next(char e) {
            return e == 'a' ? OCCUPIED : e == 'x' ? FREE : this;
        }
    },
    OCCUPIED(120) {
        BedState next(char e) {
            return e == 'd' ? CLEANING : this;
        }
    },
    CLEANING(10) {
        BedState next(char e) {
            return e == 'c' ? FREE : this;
        }
    };

    private final int rate;

    BedState(int rate) {
        this.rate = rate;
    }

    int rate() {
        return rate;
    }

    abstract BedState next(char e);
}

class Ward {
    private final BedState[] state;
    private final long[] bill;
    private long total;
    private int occupied;

    Ward(int n) {
        state = new BedState[n + 1];
        Arrays.fill(state, BedState.FREE);
        bill = new long[n + 1];
    }

    void event(int bed, char e) {
        BedState old = state[bed];
        BedState now = old.next(e);
        if (old == BedState.OCCUPIED) occupied--;
        if (now == BedState.OCCUPIED) occupied++;
        state[bed] = now;
    }

    void pass(int bed, int hours) {
        long add = (long) state[bed].rate() * hours;
        bill[bed] += add;
        total += add;
    }

    String show(int bed) {
        return state[bed] + " " + bill[bed];
    }

    String summary() {
        long sum = 0;
        int busy = 0;
        for (int i = 1; i < state.length; i++) {
            sum += bill[i];
            if (state[i].rate() == 120) busy++;
        }
        return sum + " " + busy;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        Ward ward = new Ward(n);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("t")) {
                out.append(ward.summary()).append('\n');
                continue;
            }
            int bed = in.nextInt();
            if (op.equals("e")) ward.event(bed, in.next().charAt(0));
            else if (op.equals("h")) ward.pass(bed, in.nextInt());
            else out.append(ward.show(bed)).append('\n');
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
