import java.io.*;
import java.util.*;

public class Main {
    // seen[c] says "letter c is already in the line". A capital is first turned into its small
    // letter, so A and a fill the same box. Anything that is not a letter is skipped.
    // found grows only the first time a box is filled, so a repeated letter is counted once.
    static int countMissing(String line) {
        boolean[] seen = new boolean[26];
        int found = 0;
        for (int i = 0; i < line.length(); i++) {
            char ch = line.charAt(i);
            if (ch >= 'A' && ch <= 'Z') ch = (char) (ch - 'A' + 'a');
            if (ch >= 'a' && ch <= 'z') {
                int c = ch - 'a';
                if (!seen[c]) {
                    seen[c] = true;
                    found++;  // viz: new
                }
            }
        }
        return 26 - found;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String line = in.nextLine();
        int missing = countMissing(line);
        String answer = missing == 0 ? "YES" : String.valueOf(missing);
        System.out.println(answer);  // viz: print
    }
}

// Reads input fast. Here you only call in.nextLine(), which returns one whole line.
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    String nextLine() throws IOException {
        st = null;
        return br.readLine();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
