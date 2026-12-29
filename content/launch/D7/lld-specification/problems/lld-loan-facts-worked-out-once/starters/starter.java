import java.io.*;
import java.util.*;

interface Rule {
    int work(FactBook book);
}

class FactBook {
    void give(String name, int value) {} // TODO

    void define(String name, Rule rule) {}

    int get(String name) { return 0; }
}

class AllTrue implements Rule {
    AllTrue(List<String> names) {}

    public int work(FactBook book) { return 0; }
}

// ---- The program around your classes. ----
public class Main {
    static Rule read(In in, String word) throws IOException {
        if (word.equals("alltrue") || word.equals("sum")) {
            List<String> names = new ArrayList<>();
            for (int k = in.nextInt(); k > 0; k--) names.add(in.next());
            if (word.equals("alltrue")) return new AllTrue(names);
            return book -> {
                int sum = 0;
                for (String name : names) sum += book.get(name);
                return Math.min(1000000, sum);
            };
        }
        String f = in.next(), x = in.next();
        if (word.equals("least")) return book -> book.get(f) >= Integer.parseInt(x) ? 1 : 0;
        String y = in.next();
        return book -> book.get(book.get(f) != 0 ? x : y);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        List<String> notes = new ArrayList<>();
        FactBook a = new FactBook(), b = new FactBook(), now = a;
        for (int q = in.nextInt(); q > 0; q--) {
            String word = in.next(), name = in.next();
            switch (word) {
                case "use" -> now = name.equals("a") ? a : b;
                case "give" -> now.give(name, in.nextInt());
                case "get" -> {
                    notes.clear();
                    out.append(now.get(name)).append(' ');
                    out.append(notes.isEmpty() ? "-" : String.join(" ", notes)).append('\n');
                }
                default -> {
                    Rule rule = read(in, word);
                    now.define(name, book -> {
                        notes.add(name);
                        return rule.work(book);
                    });
                }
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
