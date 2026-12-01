import java.io.*;
import java.util.*;

public class Main {
    // One shelf: an array a of cap slots shared by two stacks.
    // Aman's books (side 0) fill a[0], a[1], ... from the left; his top book is a[sa - 1].
    // Bilal's books (side 1) fill a[cap-1], a[cap-2], ... from the right; his top book is a[cap - sb].
    static int[] a;
    static int cap = 0, sa = 0, sb = 0;

    static boolean putBook(int side, int x) {
        if (sa + sb == cap) return false;  // viz: full
        if (side == 0) {
            a[sa] = x;
            sa++;  // viz: puta
        } else {
            a[cap - 1 - sb] = x;
            sb++;  // viz: putb
        }
        return true;
    }

    static int takeBook(int side) {
        if ((side == 0 ? sa : sb) == 0) return -1;  // viz: empty
        int x;
        if (side == 0) {
            sa--;
            x = a[sa];  // viz: takea
        } else {
            sb--;
            x = a[cap - 1 - sb];  // viz: takeb
        }
        return x;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        cap = in.nextInt();
        int q = in.nextInt();
        a = new int[cap];
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String cmd = in.next();
            int side = in.next().equals("A") ? 0 : 1;
            if (cmd.equals("put")) {
                out.append(putBook(side, in.nextInt()) ? "OK" : "FULL");
            } else {
                int x = takeBook(side);
                out.append(x == -1 ? "EMPTY" : String.valueOf(x));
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
