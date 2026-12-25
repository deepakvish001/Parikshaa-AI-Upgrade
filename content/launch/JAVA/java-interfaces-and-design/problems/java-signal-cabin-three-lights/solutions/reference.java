import java.io.*;
import java.util.*;

interface Light {
    String name();

    long full(Signal s);

    Light next();

    default void hurry(Signal s) {
    }
}

class Red implements Light {
    public String name() {
        return "RED";
    }

    public long full(Signal s) {
        return s.r;
    }

    public Light next() {
        return new Green();
    }
}

class Green implements Light {
    public String name() {
        return "GREEN";
    }

    public long full(Signal s) {
        return s.g;
    }

    public Light next() {
        return new Yellow();
    }

    @Override
    public void hurry(Signal s) {
        s.left = Math.min(s.left, s.c);
    }
}

class Yellow implements Light {
    public String name() {
        return "YELLOW";
    }

    public long full(Signal s) {
        return s.y;
    }

    public Light next() {
        return new Red();
    }
}

class Blink implements Light {
    public String name() {
        return "BLINK";
    }

    public long full(Signal s) {
        return 0;
    }

    public Light next() {
        return this;
    }
}

class Signal {
    final long r, g, y, c;
    long left;
    private Light light;

    Signal(long r, long g, long y, long c) {
        this.r = r;
        this.g = g;
        this.y = y;
        this.c = c;
        light = new Red();
        left = r;
    }

    private void step() {
        light = light.next();
        left = light.full(this);
    }

    void pass(long t) {
        if (light instanceof Blink) return;
        t %= r + g + y;
        while (t >= left) {
            t -= left;
            step();
        }
        left -= t;
    }

    void hurry() {
        light.hurry(this);
    }

    void fail() {
        light = new Blink();
    }

    void fix() {
        if (light instanceof Blink) {
            light = new Red();
            left = r;
        }
    }

    String show() {
        if (light instanceof Blink) return light.name();
        return light.name() + " " + left;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        long r = in.nextLong();
        long g = in.nextLong();
        long y = in.nextLong();
        long c = in.nextLong();
        int q = in.nextInt();
        Signal signal = new Signal(r, g, y, c);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int op = in.nextInt();
            if (op == 1) signal.pass(in.nextLong());
            else if (op == 2) signal.hurry();
            else if (op == 3) signal.fail();
            else signal.fix();
            out.append(signal.show()).append('\n');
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
