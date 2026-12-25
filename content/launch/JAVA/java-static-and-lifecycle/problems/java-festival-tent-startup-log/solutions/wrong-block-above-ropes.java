import java.io.*;
import java.util.*;

class Tent {
    static int made = 0;

    static {
        System.out.println("load Tent");
    }

    final int id;

    {
        System.out.println("block Tent");
    }

    Tent() {
        id = ++made;
        show();
        System.out.println("end Tent " + id);
    }

    void show() {
        System.out.println("show " + id);
    }
}

class LightTent extends Tent {
    static final int ROWS = 12;
    static int lit = 0;

    static {
        System.out.println("load LightTent");
    }

    final int bulbs;
    final int hooks = 4;
    {
        System.out.println("block LightTent " + hooks + " " + this.ropes);
    }

    final int ropes = tie();

    static int tie() {
        System.out.println("tie");
        return 6;
    }

    LightTent(int bulbs) {
        this.bulbs = bulbs;
        lit++;
        System.out.println("end LightTent " + id + " " + bulbs + " " + hooks + " " + ropes);
    }

    @Override
    void show() {
        System.out.println("show " + id + " " + bulbs + " " + hooks + " " + ropes);
    }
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
