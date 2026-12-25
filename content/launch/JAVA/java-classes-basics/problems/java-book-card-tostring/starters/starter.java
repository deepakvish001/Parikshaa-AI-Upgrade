import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        Book first = new Book(in.next(), in.nextInt());
        Book second = new Book(in.next(), in.nextInt());
        int q = in.nextInt();
        while (q-- > 0) {
            int t = in.nextInt(), i = in.nextInt();
            Book book = i == 1 ? first : second;
            if (t == 1) book.lend();
            else book.takeBack();
            System.out.println(book);
        }
    }
}

// Write the class Book here, with private fields.
class Book {
    Book(String title, int copies) {}
    void lend() {}
    void takeBack() {}
    public String toString() { return ""; }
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
