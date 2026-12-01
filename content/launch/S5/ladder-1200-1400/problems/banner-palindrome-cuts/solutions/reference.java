import java.io.*;
import java.util.*;

public class Main {
    // True if s[lo..hi] reads the same from both ends.
    static boolean isMirror(String s, int lo, int hi) {
        while (lo < hi) {
            if (s.charAt(lo) != s.charAt(hi)) return false;
            lo++;
            hi--;
        }
        return true;
    }

    // pieces holds the pieces cut so far; they cover s[0..start-1].
    static void place(String s, int start, ArrayList<String> pieces, ArrayList<String> ways) {
        if (start == s.length()) {
            ways.add(String.join(" ", pieces));  // viz: done
            return;
        }
        // Try the next piece s[start..end], the shortest first, so the ways come out in the asked order.
        for (int end = start; end < s.length(); end++) {
            if (isMirror(s, start, end)) {
                pieces.add(s.substring(start, end + 1));  // viz: take
                place(s, end + 1, pieces, ways);
                pieces.remove(pieces.size() - 1);  // undo: the next piece length starts from the same state
            }
        }
    }

    static ArrayList<String> cutWays(String s) {
        ArrayList<String> ways = new ArrayList<>();
        place(s, 0, new ArrayList<>(), ways);
        return ways;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        ArrayList<String> ways = cutWays(s);
        StringBuilder out = new StringBuilder();
        out.append(ways.size()).append('\n');
        for (String w : ways) out.append(w).append('\n');
        System.out.print(out);
    }
}

// Reads tokens fast. You only call in.next() / in.nextInt() / in.nextLong().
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
