import java.io.*;
import java.util.*;

class Shelf {
    private int room;
    private final Map<String, Integer> items = new HashMap<>();
    private final List<String> order = new ArrayList<>();

    Shelf(int room) {
        this.room = room;
    }

    String place(String item, int price) {
        order.remove(item);
        order.add(item);
        items.put(item, price);
        if (order.size() <= room) return null;
        String first = order.remove(0);
        items.remove(first);
        return first;
    }

    int use(String item) {
        if (!items.containsKey(item)) return -1;
        order.remove(item);
        order.add(item);
        return items.get(item);
    }

    List<String> resize(int newRoom) {
        room = newRoom;
        List<String> out = new ArrayList<>();
        while (order.size() > room) {
            String first = order.remove(0);
            items.remove(first);
            out.add(first);
        }
        return out;
    }

    int count() {
        return items.size();
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Shelf[] shelves = new Shelf[2];
        shelves[0] = new Shelf(in.nextInt());
        shelves[1] = new Shelf(in.nextInt());
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            Shelf s = shelves[in.nextInt() - 1];
            if (op.equals("place")) {
                String item = in.next();
                String left = s.place(item, in.nextInt());
                out.append(left == null ? "-" : left);
            } else if (op.equals("use")) {
                out.append(s.use(in.next()));
            } else if (op.equals("resize")) {
                List<String> left = s.resize(in.nextInt());
                out.append(left.isEmpty() ? "-" : String.join(" ", left));
            } else {
                out.append(s.count());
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
