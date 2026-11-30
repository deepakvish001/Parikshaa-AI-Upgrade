import java.io.*;
import java.util.*;

public class Main {
    // Bug: the count is kept as an Integer and the comparator tests a.c == b.c. That compares
    // 2 object references, not 2 numbers. Java caches Integer objects only for -128..127, so
    // equal counts up to 127 compare equal, but 2 equal counts of 128 or more are different
    // objects: the tie is missed, the order breaks and remove() can miss the old entry.
    static final class Entry {
        final Integer c;
        final String w;

        Entry(Integer c, String w) {
            this.c = c;
            this.w = w;
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int q = Integer.parseInt(st.nextToken()), k = Integer.parseInt(st.nextToken());
        HashMap<String, Integer> cnt = new HashMap<>();
        TreeSet<Entry> board = new TreeSet<>((a, b) -> a.c == b.c ? a.w.compareTo(b.w) : (a.c > b.c ? -1 : 1));
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String w = br.readLine().trim();
            if (!w.equals("?")) {
                Integer c = cnt.get(w);
                if (c != null) board.remove(new Entry(c, w));
                Integer next = (c == null) ? 1 : c + 1;
                cnt.put(w, next);
                board.add(new Entry(next, w));
                continue;
            }
            if (board.isEmpty()) {
                out.append("EMPTY\n");
                continue;
            }
            int taken = 0;
            for (Entry e : board) {
                if (taken == k) break;
                if (taken > 0) out.append(' ');
                out.append(e.w).append(' ').append(e.c);
                taken++;
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}
