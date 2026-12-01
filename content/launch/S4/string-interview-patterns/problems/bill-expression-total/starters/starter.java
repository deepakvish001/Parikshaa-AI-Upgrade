import java.io.*;
import java.util.*;

public class Main {
    static long evaluate(String s) {
        // TODO: return the value of the bill line s (numbers, + - *, spaces; * before + and -).
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = Integer.parseInt(in.nextLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) out.append(evaluate(in.nextLine())).append('\n');
        System.out.print(out);
    }
}

// Reads input fast. Here you only call in.nextLine(), which returns one whole line.
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));

    String nextLine() throws IOException {
        String line = br.readLine();
        return line == null ? "" : line;
    }
}
