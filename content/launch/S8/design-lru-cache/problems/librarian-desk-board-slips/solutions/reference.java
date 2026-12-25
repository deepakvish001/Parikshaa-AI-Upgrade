import java.io.*;
import java.util.*;

public class Main {
    static class BoardSlips {
        private final LinkedHashMap<Integer, Integer> slips;

        BoardSlips(int capacity) {
            slips = new LinkedHashMap<Integer, Integer>(16, 0.75f, true) {
                @Override
                protected boolean removeEldestEntry(Map.Entry<Integer, Integer> eldest) {
                    return size() > capacity;
                }
            };
        }

        int lookUp(int book) {
            return slips.getOrDefault(book, -1);  // viz: look
        }

        void write(int book, int shelf) {
            slips.put(book, shelf);  // viz: write
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        BoardSlips board = new BoardSlips(in.nextInt());
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            int book = in.nextInt();
            if (op.equals("L")) out.append(board.lookUp(book)).append('\n');
            else board.write(book, in.nextInt());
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
