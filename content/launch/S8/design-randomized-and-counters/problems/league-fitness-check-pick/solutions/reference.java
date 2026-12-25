import java.io.*;
import java.util.*;

public class Main {
    static class CheckPool {
        private final ArrayList<Integer> row = new ArrayList<>();
        private final HashMap<Integer, Integer> place = new HashMap<>();

        CheckPool() {}

        int join(int id) {
            if (place.containsKey(id)) return 0;
            place.put(id, row.size());
            row.add(id);
            return 1;  // viz: join
        }

        int leave(int id) {
            Integer p = place.get(id);
            if (p == null) return 0;
            int last = row.get(row.size() - 1);
            row.set(p, last);
            place.put(last, p);
            row.remove(row.size() - 1);
            place.remove(id);
            return 1;  // viz: leave
        }

        int pick(int r) {
            return row.isEmpty() ? -1 : row.get(r % row.size());  // viz: pick
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        CheckPool pool = new CheckPool();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String kind = in.next();
            int x = in.nextInt();
            int answer = kind.equals("J") ? pool.join(x) : kind.equals("L") ? pool.leave(x) : pool.pick(x);
            out.append(answer).append('\n');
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
