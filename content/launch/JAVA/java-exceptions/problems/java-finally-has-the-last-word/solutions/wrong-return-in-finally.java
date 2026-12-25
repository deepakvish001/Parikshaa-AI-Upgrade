import java.io.*;
import java.util.*;

class PowerCut extends RuntimeException {
}

class Washer {
    private final int limit;
    private int meter;
    private boolean locked;
    boolean cutNow;

    Washer(int limit) {
        this.limit = limit;
    }

    void lock() {
        locked = true;
    }

    void unlock() {
        locked = false;
    }

    boolean isLocked() {
        return locked;
    }

    int meter() {
        return meter;
    }

    void reset() {
        meter = 0;
    }

    void spin(int clothes) {
        if (!locked) throw new IllegalStateException("door is open");
        if (cutNow) {
            meter += clothes;
            throw new PowerCut();
        }
        if (clothes > limit) {
            meter += 1;
            throw new IllegalStateException("too many clothes");
        }
        meter += 10 + 2 * clothes;
    }
}

public class Main {
    static int wash(Washer m, int clothes) {
        m.lock();
        int result = -1;
        try {
            m.spin(clothes);
            result = m.meter();
        } catch (IllegalStateException e) {
            result = -1;
        } finally {
            m.reset();
            m.unlock();
            return result;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Washer m = new Washer(in.nextInt());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            int clothes = in.nextInt();
            m.cutNow = in.nextInt() == 1;
            try {
                int t = wash(m, clothes);
                out.append(t < 0 ? "overload" : "time " + t);
            } catch (PowerCut e) {
                out.append("power cut");
            }
            out.append(" meter=").append(m.meter());
            out.append(m.isLocked() ? " door=shut\n" : " door=open\n");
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
