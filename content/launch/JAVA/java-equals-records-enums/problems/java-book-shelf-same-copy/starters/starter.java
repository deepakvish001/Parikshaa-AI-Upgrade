import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        Set<Book> shelf = new HashSet<>();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            String title = in.next();
            Book book = new Book(title, in.nextInt());
            if (book.equals(null) || book.equals(title)) out.append("broken\n");
            out.append(shelf.add(book) ? "new\n" : "old\n");
        }
        out.append(shelf.size()).append('\n');
        System.out.print(out);
    }
}

// Write the class Book here: a constructor, equals and hashCode.
class Book {
    Book(String title, int edition) {}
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
