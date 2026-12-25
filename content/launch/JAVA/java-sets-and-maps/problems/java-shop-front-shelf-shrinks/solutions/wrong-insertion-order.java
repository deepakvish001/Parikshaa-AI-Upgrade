import java.io.*;
import java.util.*;

class Shelf {
    private int room;
    private String gone;
    private final LinkedHashMap<String, Integer> items = new LinkedHashMap<>(16, 0.75f, false) {
        @Override
        protected boolean removeEldestEntry(Map.Entry<String, Integer> eldest) {
            if (size() <= room) return false;
            gone = eldest.getKey();
            return true;
        }
    };

    Shelf(int room) {
        this.room = room;
    }

    String place(String item, int price) {
        gone = null;
        items.put(item, price);
        return gone;
    }

    int use(String item) {
        return items.getOrDefault(item, -1);
    }

    List<String> resize(int newRoom) {
        room = newRoom;
        List<String> out = new ArrayList<>();
        Iterator<String> it = items.keySet().iterator();
        while (items.size() > room) {
            out.add(it.next());
            it.remove();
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
