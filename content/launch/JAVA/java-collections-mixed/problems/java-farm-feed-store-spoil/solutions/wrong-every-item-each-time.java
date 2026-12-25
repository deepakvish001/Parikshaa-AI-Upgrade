import java.io.*;
import java.util.*;

public class Main {
    static class Store {
        private final Map<String, TreeMap<Integer, Integer>> lots = new HashMap<>();
        private final TreeMap<Integer, Set<String>> byDay = new TreeMap<>();
        private final Map<String, Integer> total = new HashMap<>();

        void in(String item, int day, int count) {
            lots.computeIfAbsent(item, x -> new TreeMap<>()).merge(day, count, Integer::sum);
            byDay.computeIfAbsent(day, x -> new HashSet<>()).add(item);
            total.merge(item, count, Integer::sum);
        }

        int use(String item, int count) {
            TreeMap<Integer, Integer> own = lots.get(item);
            int got = 0;
            while (own != null && got < count && !own.isEmpty()) {
                int day = own.firstKey();
                int have = own.get(day);
                int take = Math.min(have, count - got);
                got += take;
                if (take == have) {
                    own.remove(day);
                    Set<String> items = byDay.get(day);
                    items.remove(item);
                    if (items.isEmpty()) byDay.remove(day);
                } else own.put(day, have - take);
            }
            if (got > 0) total.merge(item, -got, Integer::sum);
            return got;
        }

        int spoil(int day) {
            SortedMap<Integer, Set<String>> old = byDay.headMap(day);
            int gone = 0;
            for (Map.Entry<String, TreeMap<Integer, Integer>> e : lots.entrySet()) {
                SortedMap<Integer, Integer> part = e.getValue().headMap(day);
                for (int count : part.values()) {
                    total.merge(e.getKey(), -count, Integer::sum);
                    gone += count;
                }
                part.clear();
            }
            old.clear();
            return gone;
        }

        int stock(String item) {
            return total.getOrDefault(item, 0);
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Store store = new Store();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("in")) {
                String item = in.next();
                int day = in.nextInt();
                store.in(item, day, in.nextInt());
            } else if (op.equals("use")) {
                String item = in.next();
                out.append(store.use(item, in.nextInt())).append('\n');
            } else if (op.equals("spoil")) out.append(store.spoil(in.nextInt())).append('\n');
            else out.append(store.stock(in.next())).append('\n');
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
