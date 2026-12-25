import java.io.*;
import java.util.*;

class GatePass {
    private static int next = 101;
    private static int outside = 0;
    private final int serial;
    private final String name;
    private final int days;
    private boolean returned;

    private GatePass(String name, int days) {
        this.serial = next++;
        this.name = name;
        this.days = days;
        outside++;
    }

    static GatePass issue(String name, int days) {
        if (days < 1 || days > 30) {
            next++;
            return null;
        }
        return new GatePass(name, days);
    }

    int serial() {
        return serial;
    }

    String name() {
        return name;
    }

    int days() {
        return days;
    }

    boolean handBack() {
        if (returned) return false;
        returned = true;
        outside--;
        return true;
    }

    static int out() {
        return outside;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        HashMap<Integer, GatePass> bySerial = new HashMap<>();
        for (int i = 0; i < q; i++) {
            String cmd = in.next();
            if (cmd.equals("issue")) {
                String name = in.next();
                GatePass p = GatePass.issue(name, in.nextInt());
                if (p == null) System.out.println("refused");
                else {
                    bySerial.put(p.serial(), p);
                    System.out.println(p.serial());
                }
            } else if (cmd.equals("out")) {
                System.out.println(GatePass.out());
            } else {
                GatePass p = bySerial.get(in.nextInt());
                if (p == null) System.out.println("unknown");
                else if (cmd.equals("show")) System.out.println(p.serial() + " " + p.name() + " " + p.days());
                else System.out.println(p.handBack() ? "ok" : "already");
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
