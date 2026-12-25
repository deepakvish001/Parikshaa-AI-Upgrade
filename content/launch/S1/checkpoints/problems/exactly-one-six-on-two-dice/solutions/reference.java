import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int a = in.nextInt();
        int b = in.nextInt();
        boolean first = a == 6;  // viz: x
        boolean second = b == 6;  // viz: y
        boolean oneSix = first != second;  // viz: z
        if (oneSix || a + b == 7) System.out.println("STAR");  // viz: w
        else System.out.println("NO");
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
