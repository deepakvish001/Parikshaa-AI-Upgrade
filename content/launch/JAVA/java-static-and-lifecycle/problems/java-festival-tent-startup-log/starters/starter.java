import java.io.*;
import java.util.*;

// Write the classes Tent and LightTent here.
class Tent {
    static int made = 0;
    void show() {}
}
class LightTent extends Tent {
    static final int ROWS = 0;
    static int lit = 0;
    LightTent(int bulbs) {}
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        while (q-- > 0) {
            String cmd = in.next();
            if (cmd.equals("tent")) {
                new Tent();
            } else if (cmd.equals("light")) {
                new LightTent(in.nextInt());
            } else if (cmd.equals("rows")) {
                int v = LightTent.ROWS;
                System.out.println("rows " + v);
            } else if (cmd.equals("made")) {
                int v = Tent.made;
                System.out.println("made " + v);
            } else if (cmd.equals("shared")) {
                int v = LightTent.made;
                System.out.println("shared " + v);
            } else {
                int v = LightTent.lit;
                System.out.println("lit " + v);
            }
        }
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
