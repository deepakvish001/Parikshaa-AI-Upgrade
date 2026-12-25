import java.io.*;
import java.lang.reflect.Array;
import java.util.*;

class Book {
    final String title;
    final int pages;

    Book(String title, int pages) {
        this.title = title;
        this.pages = pages;
    }

    public String toString() {
        return title + ":" + pages;
    }
}

class Comic extends Book {
    Comic(String title, int pages) {
        super(title, pages);
    }

    public String toString() {
        return super.toString() + "*";
    }
}

class Shelf<T> {
    private final Class<T> type;
    private final List<T> items = new ArrayList<>();
    private T[] saved;

    Shelf(Class<T> type) {
        this.type = type;
    }

    boolean offer(Object item) {
        if (!type.isInstance(item)) return false;
        items.add(type.cast(item));
        return true;
    }

    int size() {
        return items.size();
    }

    T get(int i) {
        return items.get(i);
    }

    @SuppressWarnings("unchecked")
    T[] toArray() {
        if (saved == null || saved.length != items.size()) saved = items.toArray((T[]) Array.newInstance(type, items.size()));
        return saved;
    }
}

public class Main {
    static <T> String show(T[] a) {
        String row = a.getClass().getSimpleName() + " " + a.length;
        if (a.length > 0) {
            row += " " + a[0] + " " + a[a.length - 1];
            a[0] = null;
        }
        return row;
    }

    static <T> String at(Shelf<T> shelf, int i) {
        return i <= shelf.size() ? String.valueOf(shelf.get(i - 1)) : "-";
    }

    public static void main(String[] args) throws Exception {
        In in = new In();
        int q = in.nextInt();
        Shelf<Book> books = new Shelf<>(Book.class);
        Shelf<Comic> comics = new Shelf<>(Comic.class);
        Shelf<String> notes = new Shelf<>(String.class);
        Shelf<Integer> tokens = new Shelf<>(Integer.class);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("add")) {
                String kind = in.next();
                Object item = null;
                if (kind.equals("book")) item = new Book(in.next(), in.nextInt());
                else if (kind.equals("comic")) item = new Comic(in.next(), in.nextInt());
                else if (kind.equals("note")) item = in.next();
                else if (kind.equals("num")) item = Integer.valueOf(in.next());
                String took = "";
                if (books.offer(item)) took += "B";
                if (comics.offer(item)) took += "C";
                if (notes.offer(item)) took += "W";
                if (tokens.offer(item)) took += "I";
                out.append(took.isEmpty() ? "-" : took);
            } else {
                char x = in.next().charAt(0);
                if (op.equals("all")) {
                    if (x == 'B') {
                        Book[] a = books.toArray();
                        out.append(show(a));
                    } else if (x == 'C') {
                        Comic[] a = comics.toArray();
                        out.append(show(a));
                    } else if (x == 'W') {
                        String[] a = notes.toArray();
                        out.append(show(a));
                    } else {
                        Integer[] a = tokens.toArray();
                        out.append(show(a));
                    }
                } else {
                    int i = in.nextInt();
                    if (x == 'B') out.append(at(books, i));
                    else if (x == 'C') out.append(at(comics, i));
                    else if (x == 'W') out.append(at(notes, i));
                    else out.append(at(tokens, i));
                }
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
