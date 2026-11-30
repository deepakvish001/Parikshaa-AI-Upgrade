import java.io.*;
import java.util.*;

public class Main {
    // Check every rule BEFORE changing anything. Balances reach 10^14, so they are long.
    // get() on a missing key returns null and creates nothing, but containsKey says it plainly.
    static HashMap<Integer, Long> bal = new HashMap<>();

    static boolean allowed(char op, int x, int y, long v) {
        if (op == 'O') return !bal.containsKey(x);
        if (op == 'D') return bal.containsKey(x);
        if (op == 'W') return bal.containsKey(x) && bal.get(x) >= v;
        return bal.containsKey(x) && bal.containsKey(y) && x != y && bal.get(x) >= v;
    }

    static void apply(char op, int x, int y, long v) {
        if (op == 'O') bal.put(x, 0L);
        else if (op == 'D') bal.put(x, bal.get(x) + v);
        else if (op == 'W') bal.put(x, bal.get(x) - v);
        else {
            bal.put(x, bal.get(x) - v);
            bal.put(y, bal.get(y) + v);
        }
    }

    static DataInputStream in;
    static byte[] buf = new byte[1 << 16];
    static int len = 0, ptr = 0;

    static int read() throws IOException {
        if (ptr == len) {
            len = in.read(buf, 0, buf.length);
            ptr = 0;
            if (len <= 0) return -1;
        }
        return buf[ptr++];
    }

    static char nextOp() throws IOException {
        int c = read();
        while (c < 'A' || c > 'Z') c = read();
        return (char) c;
    }

    static long nextLong() throws IOException {
        int c = read();
        while (c < '0' || c > '9') c = read();
        long r = 0;
        while (c >= '0' && c <= '9') {
            r = r * 10 + (c - '0');
            c = read();
        }
        return r;
    }

    public static void main(String[] args) throws IOException {
        in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = (int) nextLong();
        int first = 0;
        for (int i = 1; i <= n; i++) {
            char op = nextOp();
            int x = (int) nextLong(), y = 0;
            long v = 0;
            if (op == 'T') {
                y = (int) nextLong();
                v = nextLong();
            } else if (op != 'O') {
                v = nextLong();
            }
            if (allowed(op, x, y, v)) {
                apply(op, x, y, v);                                            // viz: apply
            } else if (first == 0) {
                first = i;                                                     // viz: first
            }
        }
        StringBuilder out = new StringBuilder();
        out.append(first == 0 ? "ALL OK" : "BROKEN " + first).append('\n');
        out.append(bal.size()).append('\n');
        Integer[] ids = bal.keySet().toArray(new Integer[0]);
        Arrays.sort(ids);
        for (int x : ids) {
            out.append(x).append(' ').append(bal.get(x)).append('\n');        // viz: list
        }
        System.out.print(out);
    }
}
