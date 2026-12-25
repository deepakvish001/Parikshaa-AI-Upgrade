import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int a = in.nextInt(), b = in.nextInt();
        int total = a + b;  // viz: add
        boolean dry = total == 0;  // viz: none
        boolean light = total <= 10;  // viz: ten
        boolean good = total <= 50;  // viz: fifty
        if (dry) System.out.println("DRY");
        else if (light) System.out.println("LIGHT");
        else if (good) System.out.println("GOOD");
        else System.out.println("HEAVY");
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
