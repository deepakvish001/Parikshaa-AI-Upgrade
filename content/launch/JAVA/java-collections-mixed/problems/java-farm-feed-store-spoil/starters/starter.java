import java.io.*;
import java.util.*;

public class Main {
// Write the class Store here.
static class Store {
    void in(String item, int day, int count) {}
    int use(String item, int count) { return 0; }
    int spoil(int day) { return 0; }
    int stock(String item) { return 0; }
}

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Store store = new Store();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("in")) {
                String item = in.next();
                int day = in.nextInt();
                store.in(item, day, in.nextInt());
            } else if (op.equals("use")) {
                String item = in.next();
                out.append(store.use(item, in.nextInt())).append('\n');
            } else if (op.equals("spoil")) out.append(store.spoil(in.nextInt())).append('\n');
            else out.append(store.stock(in.next())).append('\n');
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
