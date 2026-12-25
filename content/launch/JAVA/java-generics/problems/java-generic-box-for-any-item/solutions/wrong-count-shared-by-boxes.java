import java.io.*;
import java.util.*;

class Box<T> {
    private T item;
    private static int count;

    boolean put(T value) {
        if (item != null) return false;
        item = value;
        count++;
        return true;
    }

    T look() {
        return item;
    }

    T take() {
        T out = item;
        item = null;
        return out;
    }

    int filled() {
        return count;
    }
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
