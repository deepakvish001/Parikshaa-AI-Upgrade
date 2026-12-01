import java.io.*;
import java.util.*;

public class Main {
    // line is one whole line "first last city" with single spaces, like "aMaN verMA delhi".
    // Return "LAST, First (city)": the last name all capitals, the first name with only its
    // first letter capital, and the city exactly as typed. Example: "VERMA, Aman (delhi)".
    // Tip: a StringTokenizer splits the line into words.
    static String makeCard(String line) {
        // TODO: your code here
        return "";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = Integer.parseInt(in.nextLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < n; k++) {
            String line = in.nextLine();
            out.append(makeCard(line)).append('\n');
        }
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
