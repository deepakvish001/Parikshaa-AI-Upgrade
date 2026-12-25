import java.io.*;
import java.util.*;

public class Main {
    static class Shelf {
        private final List<String> books = new ArrayList<>();

        void add(String title) {
            books.add(title);
        }

        boolean remove(String title) {
            return books.remove(title);
        }

        List<String> window() {
            return Collections.unmodifiableList(books);
        }

        List<String> photo() {
            return Collections.unmodifiableList(books);
        }
    }

    static String tryAdd(List<String> list) {
        try {
            list.add("zzz");
            return "changed";
        } catch (UnsupportedOperationException e) {
            return "refused";
        }
    }

    static String show(List<String> list, int i) {
        return list.size() + " " + (i <= list.size() ? list.get(i - 1) : "-");
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Shelf shelf = new Shelf();
        List<String> window = shelf.window();
        List<List<String>> photos = new ArrayList<>();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("add")) shelf.add(in.next());
            else if (op.equals("remove")) out.append(shelf.remove(in.next()) ? "yes" : "no").append('\n');
            else if (op.equals("photo")) photos.add(shelf.photo());
            else if (op.equals("now")) out.append(show(window, in.nextInt())).append('\n');
            else if (op.equals("old")) {
                int k = in.nextInt(), i = in.nextInt();
                out.append(show(k <= photos.size() ? photos.get(k - 1) : new ArrayList<String>(), i)).append('\n');
            } else {
                out.append(tryAdd(window));
                if (!photos.isEmpty()) out.append(' ').append(tryAdd(photos.get(0)));
                out.append('\n');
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
