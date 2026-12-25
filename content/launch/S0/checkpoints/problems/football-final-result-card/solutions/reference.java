import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        String a = in.next();    // the first team is already read
        String b = in.next();    // the second team is already read
        int x = in.nextInt();    // the first team's goals are already read
        int y = in.nextInt();    // the second team's goals are already read

        int total = x + y;  // viz: s1
        System.out.println("" + a + " " + x + " - " + y + " " + b);  // viz: s2
        System.out.println("Total goals: " + total);  // viz: s3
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
