import java.io.*;
import java.util.*;

// Write the class PriceBoard here.
class PriceBoard {
    void post(String item, int price) {}
    void drop(String item) {}
    void renew(String item) {}
    int price(String item) { return -1; }
    List<String> top(int k) { return new ArrayList<>(); }
    List<String> record(int k) { return new ArrayList<>(); }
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
