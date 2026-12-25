import java.io.*;
import java.util.*;

public class Main {
    // Write the record BatKey(String brand, int size) and the class Shelf.
    record BatKey(String brand, int size) {}
    static class Shelf {
        int add(BatKey key, int qty) { return 0; }
        boolean sell(BatKey key) { return false; }
        int count(BatKey key) { return 0; }
        int kinds() { return 0; }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Shelf shelf = new Shelf();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int type = in.nextInt();
            BatKey key = new BatKey(in.next(), in.nextInt());
            if (type == 1) out.append(shelf.add(key, in.nextInt()));
            else if (type == 2) out.append(shelf.sell(key) ? "sold" : "no " + key);
            else out.append(shelf.count(key));
            out.append('\n');
        }
        out.append(shelf.kinds());
        System.out.println(out);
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
