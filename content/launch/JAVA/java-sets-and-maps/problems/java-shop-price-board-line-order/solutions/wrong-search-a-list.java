import java.io.*;
import java.util.*;

class PriceBoard {
    private final List<String> names = new ArrayList<>();
    private final Map<String, Integer> board = new HashMap<>();
    private final Set<String> ever = new LinkedHashSet<>();

    void post(String item, int price) {
        if (!names.contains(item)) names.add(item);
        board.put(item, price);
        ever.add(item);
    }

    void drop(String item) {
        if (names.remove(item)) board.remove(item);
    }

    void renew(String item) {
        if (names.remove(item)) names.add(item);
    }

    int price(String item) {
        return board.getOrDefault(item, -1);
    }

    List<String> top(int k) {
        List<String> out = new ArrayList<>();
        for (int i = 0; i < names.size() && i < k; i++) out.add(names.get(i) + "=" + board.get(names.get(i)));
        return out;
    }

    List<String> record(int k) {
        List<String> out = new ArrayList<>();
        for (String item : ever) {
            if (out.size() == k) break;
            out.add(item);
        }
        return out;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        PriceBoard b = new PriceBoard();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("top") || op.equals("record")) {
                int k = in.nextInt();
                List<String> got = op.equals("top") ? b.top(k) : b.record(k);
                out.append(got.isEmpty() ? "empty" : String.join(" ", got)).append('\n');
                continue;
            }
            String item = in.next();
            if (op.equals("post")) b.post(item, in.nextInt());
            else if (op.equals("drop")) b.drop(item);
            else if (op.equals("renew")) b.renew(item);
            else out.append(b.price(item)).append('\n');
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
