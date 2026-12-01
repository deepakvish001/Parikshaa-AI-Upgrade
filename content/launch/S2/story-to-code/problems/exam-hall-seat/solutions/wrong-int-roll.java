import java.io.*;
import java.util.*;

public class Main {
    // Wrong: reads the roll number with nextInt (Integer.parseInt). With up to 10^10 students,
    // a roll number above 2147483647 throws NumberFormatException.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int h = in.nextInt(), s = in.nextInt();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            int roll = in.nextInt();
            out.append((roll - 1) / s + 1).append(' ').append((roll - 1) % s + 1).append('\n');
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
