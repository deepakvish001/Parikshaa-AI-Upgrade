import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int coins = in.nextInt();    // the child's coins are already read
        int price = in.nextInt();    // the coins for one game are already read

        int games = coins / price;  // viz: s1
        int rest = coins - games * price;  // viz: s2
        System.out.println("Games: " + games);  // viz: s3
        System.out.println("Coins left: " + rest);  // viz: s4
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
