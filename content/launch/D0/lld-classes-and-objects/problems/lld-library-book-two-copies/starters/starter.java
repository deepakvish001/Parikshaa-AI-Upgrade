import java.io.*;
import java.util.*;

class Book {
    Book(String title) {} // TODO

    String title() { return ""; }

    boolean lend(String reader) { return false; }

    String giveBack() { return ""; }

    String holder() { return ""; }

    int timesLent() { return 0; }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Book> copies = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next(), sticker = in.next();
            if (command.equals("add")) {
                copies.put(sticker, new Book(in.next()));
                continue;
            }
            Book book = copies.get(sticker);
            String answer = switch (command) {
                case "lend" -> book.lend(in.next()) ? "lent" : "refused";
                case "back" -> book.giveBack();
                case "holder" -> book.holder();
                case "times" -> "" + book.timesLent();
                default -> book.title();
            };
            out.append(answer).append('\n');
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
