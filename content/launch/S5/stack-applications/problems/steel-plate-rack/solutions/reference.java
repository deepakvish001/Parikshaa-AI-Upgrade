import java.io.*;
import java.util.*;

public class Main {
    // The rack: an array a of size cap, and sz = how many plates are on it.
    // The top plate is a[sz - 1].
    static int[] a;
    static int sz = 0, cap = 0;

    static boolean pushPlate(int x) {
        if (sz == cap) return false;  // viz: full
        a[sz] = x;
        sz++;  // viz: push
        return true;
    }

    static int popPlate() {
        if (sz == 0) return -1;  // viz: empty
        sz--;
        int x = a[sz];  // viz: pop
        return x;
    }

    static int topPlate() {
        if (sz == 0) return -1;
        return a[sz - 1];  // viz: peek
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        cap = in.nextInt();
        int q = in.nextInt();
        a = new int[cap];
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String cmd = in.next();
            if (cmd.equals("put")) {
                int x = in.nextInt();
                out.append(pushPlate(x) ? "OK" : "FULL");
            } else {
                int got = cmd.equals("take") ? popPlate() : topPlate();
                out.append(got == -1 ? "EMPTY" : String.valueOf(got));
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
