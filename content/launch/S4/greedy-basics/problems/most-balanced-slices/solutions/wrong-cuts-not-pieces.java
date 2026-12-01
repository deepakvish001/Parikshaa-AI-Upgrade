import java.io.*;
import java.util.*;

// Mistake: counts the cuts, not the pieces. The balance reaches 0 at the very end too, but that is
// the end of the tape, not a cut, so it skips it and prints 1 less than the number of pieces.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String s = in.next();
        int bal = 0, start = 0, cuts = 0;
        StringBuilder sizes = new StringBuilder();
        for (int i = 0; i < n; i++) {
            bal += (s.charAt(i) == 'L') ? 1 : -1;
            if (bal == 0) {
                if (sizes.length() > 0) sizes.append(' ');
                sizes.append(i - start + 1);
                start = i + 1;
                if (i < n - 1) cuts++;
            }
        }
        System.out.println(cuts + "\n" + sizes);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
