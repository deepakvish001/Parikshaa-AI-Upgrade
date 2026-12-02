import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String s = in.next(), t = in.next();
            int[] cs = new int[26], ct = new int[26];  // fresh counts for every case
            for (int i = 0; i < s.length(); i++) cs[s.charAt(i) - 'a']++;
            for (int i = 0; i < t.length(); i++) ct[t.charAt(i) - 'a']++;
            // Swaps reorder the tiles freely; a repaint swaps the counts of 2 letters on the board.
            boolean sameLetters = true;
            for (int i = 0; i < 26; i++)
                if ((cs[i] > 0) != (ct[i] > 0)) sameLetters = false;
            int[] shapeS = Arrays.copyOf(cs, 26), shapeT = Arrays.copyOf(ct, 26);
            Arrays.sort(shapeS);
            Arrays.sort(shapeT);
            boolean sameCounts = Arrays.equals(shapeS, shapeT);  // viz: compare
            String ans = (sameLetters && sameCounts) ? "YES" : "NO";
            out.append(ans).append('\n');  // viz: verdict
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
