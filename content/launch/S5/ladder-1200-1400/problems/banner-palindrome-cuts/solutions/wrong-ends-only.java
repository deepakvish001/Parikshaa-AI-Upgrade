import java.io.*;
import java.util.*;

public class Main {
    // Wrong: checks only the first and the last letter of a piece. "abca" passes the check
    // although it does not read the same backwards.
    static boolean isMirror(String s, int lo, int hi) {
        return s.charAt(lo) == s.charAt(hi);
    }

    static void place(String s, int start, ArrayList<String> pieces, ArrayList<String> ways) {
        if (start == s.length()) {
            ways.add(String.join(" ", pieces));
            return;
        }
        for (int end = start; end < s.length(); end++) {
            if (isMirror(s, start, end)) {
                pieces.add(s.substring(start, end + 1));
                place(s, end + 1, pieces, ways);
                pieces.remove(pieces.size() - 1);
            }
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine().trim();
        ArrayList<String> ways = new ArrayList<>();
        place(s, 0, new ArrayList<>(), ways);
        StringBuilder out = new StringBuilder();
        out.append(ways.size()).append('\n');
        for (String w : ways) out.append(w).append('\n');
        System.out.print(out);
    }
}
