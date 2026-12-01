import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = nextInt(in), q = nextInt(in);
        // TreeSet holds the FREE desks. floor(x) is the largest free desk <= x and ceiling(x) the
        // smallest free desk >= x. Each returns an Integer that is null when there is none, so
        // keep them as Integer and check null before unboxing.
        String sheet = nextWord(in);
        TreeSet<Integer> freeDesks = new TreeSet<>();
        for (int d = 1; d <= n; d++)
            if (sheet.charAt(d - 1) == '.') freeDesks.add(d);
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int op = nextOp(in);
            int x = nextInt(in);
            if (op == 't') {
                freeDesks.remove(x);                                           // viz: take
            } else if (op == 'f') {
                freeDesks.add(x);                                              // viz: free
            } else if (freeDesks.isEmpty()) {
                out.append("NONE\n");                                          // viz: none
            } else {
                Integer lo = freeDesks.floor(x), hi = freeDesks.ceiling(x);
                int best;
                if (lo == null) best = hi;
                else if (hi == null) best = lo;
                else best = (x - lo <= hi - x) ? lo : hi;   // a tie goes to the smaller desk
                out.append(best).append('\n');                                 // viz: pick
            }
        }
        System.out.print(out);
    }

    static String nextWord(DataInputStream in) throws IOException {
        StringBuilder sb = new StringBuilder();
        int c = in.read();
        while (c <= ' ') c = in.read();
        while (c > ' ') {
            sb.append((char) c);
            c = in.read();
        }
        return sb.toString();
    }

    // reads a word and returns its first letter: 't'ake, 'f'ree or 'n'ear
    static int nextOp(DataInputStream in) throws IOException {
        int c = in.read();
        while (c <= ' ') c = in.read();
        int first = c;
        while (c > ' ') c = in.read();
        return first;
    }

    static int nextInt(DataInputStream in) throws IOException {
        int c = in.read();
        while (c <= ' ') c = in.read();
        int r = 0;
        while (c > ' ') {
            r = r * 10 + (c - '0');
            c = in.read();
        }
        return r;
    }
}
