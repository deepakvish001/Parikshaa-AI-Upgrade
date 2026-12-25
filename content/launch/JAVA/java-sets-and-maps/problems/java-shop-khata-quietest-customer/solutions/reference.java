import java.io.*;
import java.util.*;

class Khata {
    private final LinkedHashMap<String, Long> book = new LinkedHashMap<>(16, 0.75f, true);

    void add(String name, int amount) {
        book.merge(name, (long) amount, Long::sum);
    }

    long ask(String name) {
        Long money = book.get(name);
        return money == null ? -1 : money;
    }

    boolean has(String name) {
        return book.containsKey(name);
    }

    List<String> quiet(int k) {
        List<String> out = new ArrayList<>();
        for (Map.Entry<String, Long> e : book.entrySet()) {
            if (out.size() == k) break;
            out.add(e.getKey() + ":" + e.getValue());
        }
        return out;
    }

    String close() {
        Iterator<Map.Entry<String, Long>> it = book.entrySet().iterator();
        if (!it.hasNext()) return "-";
        Map.Entry<String, Long> e = it.next();
        String result = e.getKey() + ":" + e.getValue();
        it.remove();
        return result;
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
