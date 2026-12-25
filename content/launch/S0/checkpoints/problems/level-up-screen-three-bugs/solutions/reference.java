import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        String name = in.next();    // the player's name is already read
        int level = in.nextInt();    // the finished level is already read

        int after = level + 1;  // viz: s1
        System.out.println("Player: " + name);  // viz: s2
        System.out.println("Level: " + level);  // viz: s3
        System.out.println("Next level: " + after);  // viz: s4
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
