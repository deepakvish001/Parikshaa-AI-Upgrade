import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        String name = in.next();    // the player's name is already read
        int level = in.nextInt();    // the finished level is already read

        // this runs, but gives a Wrong Answer: find and fix the 3 bugs
        int after = level;
        System.out.println("DEBUG " + name);
        System.out.println("Player: " + name);
        System.out.println("Levl: " + level);
        System.out.println("Next level: " + after);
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
