import java.io.*;
import java.util.*;

public class Main {
    // log is the register, one 'I' or 'O' for each line.
    static int missingLines(String log) {
        int added = 0;
        boolean inside = true;
        for (int i = 0; i < log.length(); i++) {
            char ch = log.charAt(i);
            if ((ch == 'I') == inside) added++;  // viz: gap
            inside = ch == 'I';  // viz: move
        }
        if (!inside) added++;
        return added;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(missingLines(in.next()));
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
