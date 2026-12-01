import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String s = in.next();
        // bal = (L steps) - (R steps) in the current piece. A piece is balanced exactly when bal is 0.
        int bal = 0, start = 0;
        StringBuilder sizes = new StringBuilder();
        int count = 0;
        for (int i = 0; i < n; i++) {
            bal += (s.charAt(i) == 'L') ? 1 : -1;  // viz: step
            if (bal == 0) {
                // Cut right after position i: the piece s[start..i] has as many L as R.
                if (count > 0) sizes.append(' ');
                sizes.append(i - start + 1);
                count++;
                start = i + 1;  // viz: cut
            }
        }
        System.out.println(count + "\n" + sizes);
    }
}

// Reads tokens fast. You only call in.next() / in.nextInt().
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
