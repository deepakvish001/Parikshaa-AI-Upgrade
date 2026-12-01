import java.io.*;
import java.util.*;

public class Main {
    // 1 entry of the board: a tag and its count. The order is "larger count first, then the
    // alphabet". Integer.compare works on int values, so there is no == on boxed numbers.
    static final class Entry implements Comparable<Entry> {
        final int c;
        final String w;

        Entry(int c, String w) {
            this.c = c;
            this.w = w;
        }

        public int compareTo(Entry o) {
            if (c != o.c) return Integer.compare(o.c, c);
            return w.compareTo(o.w);
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int q = Integer.parseInt(st.nextToken()), k = Integer.parseInt(st.nextToken());
        HashMap<String, Integer> cnt = new HashMap<>();
        TreeSet<Entry> board = new TreeSet<>();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String w = br.readLine().trim();
            if (!w.equals("?")) {
                int c = cnt.getOrDefault(w, 0);
                if (c > 0) board.remove(new Entry(c, w));
                cnt.put(w, c + 1);
                board.add(new Entry(c + 1, w));                                // viz: count
                continue;
            }
            if (board.isEmpty()) {
                out.append("EMPTY\n");                                         // viz: empty
                continue;
            }
            int taken = 0;
            for (Entry e : board) {
                if (taken == k) break;
                if (taken > 0) out.append(' ');
                out.append(e.w).append(' ').append(e.c);                       // viz: pick
                taken++;
            }
            out.append('\n');                                                  // viz: line
        }
        System.out.print(out);
    }
}
