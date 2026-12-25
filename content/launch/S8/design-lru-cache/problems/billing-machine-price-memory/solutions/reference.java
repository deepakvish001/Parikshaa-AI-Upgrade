import java.io.*;
import java.util.*;

public class Main {
    static class PriceMemory {
        private final long space;
        private long total = 0;
        private final LinkedHashMap<Integer, int[]> items = new LinkedHashMap<>(16, 0.75f, true);

        PriceMemory(int space) {
            this.space = space;
        }

        int save(int item, int price, int size) {
            int[] old = items.put(item, new int[] {price, size});
            if (old != null) total -= old[1];
            total += size;  // viz: save
            int removed = 0;
            while (total > space) {
                Iterator<int[]> oldest = items.values().iterator();
                total -= oldest.next()[1];
                oldest.remove();
                removed++;  // viz: drop
            }
            return removed;
        }

        int lookUp(int item) {
            int[] entry = items.get(item);  // viz: look
            return entry == null ? -1 : entry[0];
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        PriceMemory memory = new PriceMemory(in.nextInt());
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            int item = in.nextInt();
            if (op.equals("L")) out.append(memory.lookUp(item)).append('\n');
            else {
                int price = in.nextInt();
                out.append(memory.save(item, price, in.nextInt())).append('\n');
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
