import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        String t = in.next(), p = in.next();
        // TODO: find the shortest piece of t that holds every letter of p (with its count),
        // the leftmost one on a tie, or NONE
        String answer = "";
        System.out.println(answer);
    }
}

// Reads tokens fast. You only call in.next() here.
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
