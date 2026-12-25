import java.io.*;
import java.util.*;

public class Main {
// Write the class Desk here.
static class Desk {
    String copy(String title) { return ""; }
    String borrow(String member, String title) { return ""; }
    String giveBack(String member, String title) { return ""; }
    boolean cancel(String member, String title) { return false; }
    List<String> books(String member) { return new ArrayList<>(); }
    int waiting(String title) { return 0; }
    String first(String title) { return ""; }
}

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Desk desk = new Desk();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("c")) out.append(desk.copy(in.next()));
            else if (op.equals("l")) {
                List<String> books = desk.books(in.next());
                out.append(books.isEmpty() ? "-" : String.join(" ", books));
            } else if (op.equals("w")) {
                String t = in.next();
                out.append(desk.waiting(t)).append(' ').append(desk.first(t));
            } else {
                String m = in.next(), t = in.next();
                if (op.equals("b")) out.append(desk.borrow(m, t));
                else if (op.equals("r")) out.append(desk.giveBack(m, t));
                else out.append(desk.cancel(m, t) ? "yes" : "no");
            }
            out.append('\n');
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
