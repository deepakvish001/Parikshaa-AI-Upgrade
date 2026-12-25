import java.io.*;
import java.util.*;

// Write the generic class Box<T> here.
class Box<T> {
    boolean put(T item) { return false; }
    T look() { return null; }
    T take() { return null; }
    int filled() { return 0; }
}

public class Main {
    static <T> void show(T value, StringBuilder out) {
        out.append(value == null ? "empty" : value.toString()).append('\n');
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        Box<String> names = new Box<>();
        Box<Integer> prices = new Box<>();
        StringBuilder out = new StringBuilder();
        int q = in.nextInt();
        while (q-- > 0) {
            int box = in.nextInt();
            String cmd = in.next();
            if (cmd.equals("put")) {
                boolean ok = box == 1 ? names.put(in.next()) : prices.put(in.nextInt());
                out.append(ok ? "ok" : "full").append('\n');
            } else if (box == 1) {
                String name = cmd.equals("take") ? names.take() : names.look();
                show(name, out);
            } else {
                Integer price = cmd.equals("take") ? prices.take() : prices.look();
                show(price, out);
            }
        }
        out.append(names.filled()).append(' ').append(prices.filled()).append('\n');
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
