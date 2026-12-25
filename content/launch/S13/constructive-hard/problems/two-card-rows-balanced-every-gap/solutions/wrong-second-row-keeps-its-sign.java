import java.io.*;
import java.util.*;

public class Main {
    // Return the two rows.
    static String[] cardRows(int k, String fixed) {
        String first = fixed.substring(0, 1), second = first;
        for (int i = 1; i <= k; i++) {
            StringBuilder other = new StringBuilder();
            for (char c : second.toCharArray()) other.append(c == 'R' ? 'B' : 'R');  // viz: turned
            String plain = first + second, turned = first + other;
            if (second.charAt(0) == fixed.charAt(i)) {
                first = plain; second = turned;  // viz: keep
            } else {
                first = turned; second = turned;  // viz: swap
            }
        }
        return new String[] {first, second};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        String[] rows = cardRows(k, in.next());
        System.out.println(rows[0]);
        System.out.println(rows[1]);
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
