import java.io.*;
import java.util.*;

public class Main {
    static class TurfDiary {
        private final int gap;
        private final TreeMap<Integer, Integer> saved = new TreeMap<>();

        TurfDiary(int gap) {
            this.gap = gap;
        }

        int book(int start, int end) {
            Map.Entry<Integer, Integer> after = saved.ceilingEntry(start), before = saved.lowerEntry(start);
            int ok = 1;
            if (after != null && end + gap > after.getKey()) ok = 0;
            if (before != null && before.getValue() + gap > start) ok = 0;
            if (ok == 1) saved.put(start, end);
            return ok;  // viz: book
        }

        int cancel(int start) {
            int had = saved.remove(start) != null ? 1 : 0;
            return had;  // viz: cancel
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        TurfDiary diary = new TurfDiary(in.nextInt());
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            int start = in.nextInt();
            out.append(op.equals("B") ? diary.book(start, in.nextInt()) : diary.cancel(start)).append('\n');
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
