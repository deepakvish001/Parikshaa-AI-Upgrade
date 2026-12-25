import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int p = in.nextInt();   // the price of one notebook is already read
        int q = in.nextInt();   // the number of notebooks is already read
        int m = in.nextInt();   // the money paid is already read  // viz: read

        int total = p * q;  // viz: total
        System.out.println("Cost: " + q + " x " + p + " = " + total);  // viz: cost
        System.out.println("Paid: " + m);
        System.out.println("Change: " + (m - total));  // viz: change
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
