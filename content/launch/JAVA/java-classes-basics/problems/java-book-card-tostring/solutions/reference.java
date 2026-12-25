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

class Book {
    private final String title;
    private final int copies;
    private int free;

    Book(String title, int copies) {
        this.title = title;
        this.copies = copies;
        this.free = copies;
    }

    void lend() {
        if (free > 0) free--;
    }

    void takeBack() {
        if (free < copies) free++;
    }

    @Override
    public String toString() {
        if (free == 0) return title + ": all " + copies + " out";
        return title + ": " + free + " of " + copies + " free";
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
