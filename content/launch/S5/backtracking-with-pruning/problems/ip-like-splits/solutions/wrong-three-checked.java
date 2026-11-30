import java.io.*;
import java.util.*;

public class Main {
    // Places three numbers by recursion; the fourth is simply the rest of the string.
    static void place(int part, int pos, String s, Deque<String> cur, List<String> found) {
        int n = s.length();
        if (part == 3) {
            // BUG: the rest only needs 1 to 3 digits here; it is never checked for a leading
            // zero or for being at most 255, so 1.1.1.300 or 1.1.1.05 are accepted.
            int rest = n - pos;
            if (rest >= 1 && rest <= 3) found.add(String.join(".", cur) + "." + s.substring(pos));
            return;
        }
        int left = 4 - part;
        int rest = n - pos;
        if (rest < left || rest > 3 * left) return;
        for (int size = 1; size <= 3; size++) {
            if (pos + size > n) break;
            String piece = s.substring(pos, pos + size);
            if (size > 1 && piece.charAt(0) == '0') break;
            if (Integer.parseInt(piece) > 255) break;
            cur.addLast(piece);
            place(part + 1, pos + size, s, cur, found);
            cur.removeLast();
        }
    }

    static List<String> findCodes(String s) {
        List<String> found = new ArrayList<>();
        place(0, 0, s, new ArrayDeque<>(), found);
        return found;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            List<String> found = findCodes(in.next());
            for (String c : found) out.append(c).append('\n');
            out.append(found.size()).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
