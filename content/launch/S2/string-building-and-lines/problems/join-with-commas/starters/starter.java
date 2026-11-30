import java.io.*;
import java.util.*;

public class Main {
    // Return all the values as one string, joined by ", " (a comma and a space).
    // Nothing comes after the last value. Example: {12, -5, 0} gives "12, -5, 0".
    // Build it in a StringBuilder: String += in a loop copies the whole string each time.
    static String joinWithCommas(int[] values) {
        // TODO: your code here
        return "";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] values = new int[n];
        for (int i = 0; i < n; i++) values[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        out.append(joinWithCommas(values)).append('\n');
        System.out.print(out);
    }
}

// Reads input fast: in.nextInt() / in.nextLong() give the next number, in.nextLine() one whole line.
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
