import java.io.*;
import java.util.*;

public class Main {
    // cmds.get(i) holds the words of one command. Run them in order on boxes (val, next) and named
    // variables, and return the lines that the print commands produce ("null" for a null variable).
    static List<String> runScript(List<String[]> cmds) {
        // TODO: your code here
        return new ArrayList<>();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
    }
}

// Reads words fast. in.command() returns the words of one command: 2 for print, 4 for new, else 3.
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }

    String[] command() throws IOException {
        String w0 = next();
        if (w0.equals("print")) return new String[] {w0, next()};
        String eq = next(), w2 = next();
        if (!w0.contains(".") && w2.equals("new")) return new String[] {w0, eq, w2, next()};
        return new String[] {w0, eq, w2};
    }
}
