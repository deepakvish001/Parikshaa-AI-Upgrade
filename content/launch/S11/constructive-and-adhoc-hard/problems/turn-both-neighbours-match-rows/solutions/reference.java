import java.io.*;
import java.util.*;

public class Main {
    static int settle(char[] row, List<Integer> picks) {
        int first = 0, count = 0;
        for (int p = 0; p < row.length; p++) {
            if (row[p] != '0') continue;
            int q = p;
            int top = count > 0 ? first + count - 1 : -1;
            while (q - 2 > top) {
                row[q - 2] ^= 1;
                row[q] ^= 1;
                picks.add(q);  // viz: shift
                q -= 2;
            }
            if (count == 0) {
                first = q;  // viz: keep
                count = 1;
            } else if (q - top == 1) {
                count++;
            } else {
                row[top] ^= 1;
                row[q] ^= 1;
                picks.add(q);  // viz: cancel
                count--;
            }
        }
        return count > 0 ? count * 2 + first : 0;
    }

    // Return the picked places (from 1) that turn s into t, or null if it cannot be done.
    static List<Integer> matchRows(String s, String t) {
        List<Integer> picks = new ArrayList<>();
        List<Integer> back = new ArrayList<>();
        int formS = settle(s.toCharArray(), picks);
        int formT = settle(t.toCharArray(), back);
        if (formS != formT) return null;
        for (int i = back.size() - 1; i >= 0; i--) picks.add(back.get(i));
        return picks;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int cases = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (cases-- > 0) {
            in.nextInt();
            String s = in.next();
            String t = in.next();
            List<Integer> picks = matchRows(s, t);
            if (picks == null) {
                out.append("-1\n");
                continue;
            }
            out.append(picks.size());
            for (int p : picks) out.append(' ').append(p);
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
