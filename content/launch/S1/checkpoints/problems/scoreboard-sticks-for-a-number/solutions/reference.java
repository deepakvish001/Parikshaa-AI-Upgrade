import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        int total = 0;
        do {
            switch ((int) (n % 10)) {
                case 1: total += 2; break;
                case 7: total += 3; break;
                case 4: total += 4; break;
                case 2: case 3: case 5: total += 5; break;
                case 8: total += 7; break;
                default: total += 6;
            }
            n /= 10;  // viz: add
        } while (n > 0);
        System.out.println(total);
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
