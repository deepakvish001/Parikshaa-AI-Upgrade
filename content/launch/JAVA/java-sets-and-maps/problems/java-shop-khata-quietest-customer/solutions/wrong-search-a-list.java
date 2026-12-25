import java.io.*;
import java.util.*;

class Khata {
    private final LinkedHashMap<String, Long> book = new LinkedHashMap<>();
    private final List<String> order = new ArrayList<>();

    private void touch(String name) {
        order.remove(name);
        order.add(name);
    }

    void add(String name, int amount) {
        touch(name);
        book.merge(name, (long) amount, Long::sum);
    }

    long ask(String name) {
        Long money = book.get(name);
        if (money != null) touch(name);
        return money == null ? -1 : money;
    }

    boolean has(String name) {
        return book.containsKey(name);
    }

    List<String> quiet(int k) {
        List<String> out = new ArrayList<>();
        for (int i = 0; i < order.size() && i < k; i++) out.add(order.get(i) + ":" + book.get(order.get(i)));
        return out;
    }

    String close() {
        if (order.isEmpty()) return "-";
        String first = order.remove(0);
        return first + ":" + book.remove(first);
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Khata khata = new Khata();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("close")) {
                out.append(khata.close()).append('\n');
            } else if (op.equals("quiet")) {
                List<String> got = khata.quiet(in.nextInt());
                out.append(got.isEmpty() ? "empty" : String.join(" ", got)).append('\n');
            } else {
                String name = in.next();
                if (op.equals("add")) khata.add(name, in.nextInt());
                else if (op.equals("ask")) out.append(khata.ask(name)).append('\n');
                else out.append(khata.has(name) ? "yes" : "no").append('\n');
            }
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
