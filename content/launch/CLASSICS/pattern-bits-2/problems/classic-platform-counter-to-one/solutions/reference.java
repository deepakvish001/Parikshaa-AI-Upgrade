import java.io.*;
import java.util.*;

public class Main {
    static int fewestSteps(long n) {
        int steps = 0;
        while (n > 1) {
            if (n % 2 == 0) n /= 2;
            else if (n == 3 || n % 4 == 1) n -= 1;
            else n += 1;
            steps++;  // viz: press
        }
        return steps;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) out.append(fewestSteps(in.nextLong())).append(' ');
        System.out.println(out.toString().trim());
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
