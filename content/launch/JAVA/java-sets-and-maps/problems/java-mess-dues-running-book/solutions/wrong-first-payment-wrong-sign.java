import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        DuesBook book = new DuesBook();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String cmd = in.next();
            String name = in.next();
            if (cmd.equals("eat")) out.append(book.eat(name, in.nextInt()));
            else if (cmd.equals("pay")) out.append(book.pay(name, in.nextInt()));
            else if (cmd.equals("due")) out.append(book.due(name));
            else out.append(book.sameDue(name, in.next()));
            out.append(' ').append(book.open()).append('\n');
        }
        System.out.print(out);
    }
}

class DuesBook {
    private final Map<String, Integer> dues = new HashMap<>();

    private int change(String name, int amount) {
        dues.merge(name, amount, (old, add) -> old + add == 0 ? null : old + add);
        return due(name);
    }

    int eat(String name, int rupees) {
        return change(name, rupees);
    }

    int pay(String name, int rupees) {
        if (!dues.containsKey(name)) return 0;
        return change(name, -rupees);
    }

    int due(String name) {
        return dues.getOrDefault(name, 0);
    }

    boolean sameDue(String a, String b) {
        return due(a) == due(b);
    }

    int open() {
        return dues.size();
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
