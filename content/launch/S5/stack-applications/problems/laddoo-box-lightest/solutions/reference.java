import java.io.*;
import java.util.*;

public class Main {
    // Three parallel stacks on arrays, one entry per box (index 0 is the bottom box):
    //   wts[i] = the weight of box i, mins[i] = the lightest weight among boxes 0..i,
    //   cnts[i] = how many of boxes 0..i have that lightest weight. sz = number of boxes.
    static int[] wts = new int[50000], mins = new int[50000], cnts = new int[50000];
    static int sz = 0;

    static void addBox(int w) {
        int mn, cnt;
        if (sz == 0 || w < mins[sz - 1]) { mn = w; cnt = 1; }
        else if (w == mins[sz - 1]) { mn = w; cnt = cnts[sz - 1] + 1; }
        else { mn = mins[sz - 1]; cnt = cnts[sz - 1]; }
        wts[sz] = w;
        mins[sz] = mn;
        cnts[sz] = cnt;
        sz++;  // viz: add
    }

    static int sellBox() {
        if (sz == 0) return -1;  // viz: empty
        sz--;
        int w = wts[sz];  // viz: sell
        return w;
    }

    // Returns {lightest weight, how many boxes have it}, or null for an empty pile.
    static int[] lightest() {
        if (sz == 0) return null;  // viz: empty
        int mn = mins[sz - 1], cnt = cnts[sz - 1];  // viz: light
        return new int[]{mn, cnt};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String cmd = in.next();
            if (cmd.equals("add")) {
                addBox(in.nextInt());
            } else if (cmd.equals("sell")) {
                int w = sellBox();
                out.append(w == -1 ? "EMPTY" : String.valueOf(w)).append('\n');
            } else {
                int[] r = lightest();
                if (r == null) out.append("EMPTY\n");
                else out.append(r[0]).append(' ').append(r[1]).append('\n');
            }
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
