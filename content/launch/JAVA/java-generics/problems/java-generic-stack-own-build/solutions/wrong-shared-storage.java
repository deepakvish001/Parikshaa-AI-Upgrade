import java.io.*;
import java.util.*;

class Pile<T> {
    @SuppressWarnings("unchecked")
    private final ArrayList<T> items = (ArrayList<T>) SHARED;
    private static final ArrayList<Object> SHARED = new ArrayList<>();

    void push(T item) {
        items.add(item);
    }

    T pop() {
        if (items.isEmpty()) return null;
        return items.remove(items.size() - 1);
    }

    T look(int depth) {
        if (depth > items.size()) return null;
        return items.get(items.size() - depth);
    }

    int size() {
        return items.size();
    }
}

class Main {
    static void show(StringBuilder out, Object item) {
        out.append(item == null ? "none" : item.toString()).append('\n');
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Pile<Integer> plates = new Pile<>();
        Pile<String> chits = new Pile<>();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String word = in.next();
            if (word.equals("P")) plates.push(in.nextInt());
            else if (word.equals("W")) chits.push(in.next());
            else if (word.equals("TP")) show(out, plates.pop());
            else if (word.equals("TW")) show(out, chits.pop());
            else if (word.equals("LP")) show(out, plates.look(in.nextInt()));
            else if (word.equals("LW")) show(out, chits.look(in.nextInt()));
            else out.append(plates.size()).append(' ').append(chits.size()).append('\n');
        }
        out.append(plates.size()).append(' ').append(chits.size());
        System.out.println(out);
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
