import java.io.*;
import java.util.*;

public class Main {
    // part: how many numbers are placed already; pos: where the next number starts.
    static void place(int part, int pos, String s, Deque<String> cur, List<String> found) {
        int n = s.length();
        if (part == 4) {
            // Base case: four numbers; a code only if every digit is used.
            if (pos == n) found.add(String.join(".", cur));  // viz: found
            return;
        }
        int left = 4 - part;
        int rest = n - pos;
        // Prune: every number left needs 1 to 3 digits.
        if (rest < left || rest > 3 * left) return;  // viz: prune
        for (int size = 1; size <= 3; size++) {
            if (pos + size > n) break;
            String piece = s.substring(pos, pos + size);
            // No leading zeros: after a 0, a longer piece also starts with 0.
            if (size > 1 && piece.charAt(0) == '0') break;
            // At most 255: a longer piece is even bigger.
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
