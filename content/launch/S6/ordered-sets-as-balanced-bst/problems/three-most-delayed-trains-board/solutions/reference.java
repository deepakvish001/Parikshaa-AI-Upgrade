import java.io.*;
import java.util.*;

public class Main {
    // word[i], t[i], m[i] are one message. Return the trains shown by every "board".
    static List<List<Integer>> lateBoard(String[] word, int[] t, int[] m) {
        Map<Integer, Long> late = new HashMap<>();
        TreeSet<Long> order = new TreeSet<>();
        List<List<Integer>> boards = new ArrayList<>();
        long width = 1_000_000L;
        for (int i = 0; i < word.length; i++) {
            if (word[i].equals("board")) {
                List<Integer> shown = new ArrayList<>();
                for (long key : order) {
                    if (shown.size() == 3) break;
                    shown.add((int) Math.floorMod(key, width));
                }
                boards.add(shown);  // viz: show
                continue;
            }
            long total = m[i];
            Long old = late.remove(t[i]);
            if (old != null) {
                order.remove(-old * width + t[i]);
                total += old;
            }
            if (word[i].equals("delay")) {
                late.put(t[i], total);
                order.add(-total * width + t[i]);  // viz: place
            }
        }
        return boards;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        String[] word = new String[q];
        int[] t = new int[q];
        int[] m = new int[q];
        for (int i = 0; i < q; i++) {
            word[i] = in.next();
            if (!word[i].equals("board")) t[i] = in.nextInt();
            if (word[i].equals("delay")) m[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (List<Integer> shown : lateBoard(word, t, m)) {
            if (shown.isEmpty()) out.append(-1);
            for (int train : shown) out.append(train).append(' ');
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
