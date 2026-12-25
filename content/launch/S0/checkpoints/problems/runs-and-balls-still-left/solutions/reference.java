import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int target = in.nextInt();    // the target is already read
        int scored = in.nextInt();    // the runs scored are already read
        int overs = in.nextInt();    // the overs in the match are already read
        int bowled = in.nextInt();    // the balls bowled are already read

        int runs = target - scored;  // viz: s1
        int balls = overs * 6 - bowled;  // viz: s2
        System.out.println("Runs needed: " + runs);  // viz: s3
        System.out.println("Balls left: " + balls);  // viz: s4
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
