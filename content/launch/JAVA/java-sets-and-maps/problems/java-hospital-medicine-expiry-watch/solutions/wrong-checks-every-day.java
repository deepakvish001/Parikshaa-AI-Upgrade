import java.io.*;
import java.util.*;

public class Main {
    static class Store {
        private final TreeMap<Integer, Long> stock = new TreeMap<>();

        void add(int day, int units) {
            stock.merge(day, (long) units, Long::sum);
        }

        long discard(int today) {
            long thrown = 0;
            Iterator<Map.Entry<Integer, Long>> it = stock.entrySet().iterator();
            while (it.hasNext()) {
                Map.Entry<Integer, Long> e = it.next();
                if (e.getKey() < today) {
                    thrown += e.getValue();
                    it.remove();
                }
            }
            return thrown;
        }

        SortedMap<Integer, Long> from(int day) {
            return stock.tailMap(day);
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Store store = new Store();
        List<SortedMap<Integer, Long>> watches = new ArrayList<>();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("add")) {
                int day = in.nextInt();
                store.add(day, in.nextInt());
            } else if (op.equals("discard")) {
                out.append(store.discard(in.nextInt())).append('\n');
            } else if (op.equals("watch")) {
                watches.add(store.from(in.nextInt()));
            } else {
                SortedMap<Integer, Long> view = watches.get(in.nextInt() - 1);
                if (view.isEmpty()) out.append("none\n");
                else out.append(view.firstKey()).append(' ').append(view.get(view.firstKey())).append('\n');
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
