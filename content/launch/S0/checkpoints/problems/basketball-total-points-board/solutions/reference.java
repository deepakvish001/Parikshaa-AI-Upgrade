import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int near = in.nextInt();    // near baskets (2 points each) are already read
        int far = in.nextInt();    // far baskets (3 points each) are already read
        int free_throws = in.nextInt();    // free throws (1 point each) are already read

        int total = 2 * near + 3 * far + free_throws;  // viz: s1
        System.out.println("Points: " + total);  // viz: s2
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
