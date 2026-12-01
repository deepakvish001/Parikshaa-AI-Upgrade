import java.io.*;
import java.util.*;

public class Main {
    static String check(String line) {
        // TODO: keep only letters and digits, ignore case. Return "YES" if the line reads the same
        // both ways, else "NO i j" with the 1-based places of the first pair that does not match.
        return "";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = Integer.parseInt(in.nextLine().trim());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) out.append(check(in.nextLine())).append('\n');
        System.out.print(out);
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

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    String nextLine() throws IOException {
        String line = br.readLine();
        return line == null ? "" : line;
    }
}
