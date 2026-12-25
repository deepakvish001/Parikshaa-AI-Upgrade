import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int health = in.nextInt();    // the starting health is already read
        int hits = in.nextInt();    // the number of hits is already read
        int damage = in.nextInt();    // the damage of one hit is already read

        // this runs, but gives a Wrong Answer: find and fix the bug
        int rest = (health - hits) * damage;
        System.out.println("Health left: " + rest);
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
