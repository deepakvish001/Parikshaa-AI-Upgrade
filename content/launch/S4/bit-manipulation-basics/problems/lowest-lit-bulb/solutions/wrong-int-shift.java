import java.io.*;
import java.util.*;

// Mistake: the mask 1 << i is an int. Java uses only the low 5 bits of the shift count, and 1 << 31 is
// negative, so for a lowest lit bulb at 31 or above it prints a wrong value and index.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            long x = in.nextLong();
            for (int i = 0; i < 63; i++) {
                if ((x & (1 << i)) != 0) {
                    out.append(1 << i).append(' ').append(i).append('\n');
                    break;
                }
            }
        }
        System.out.print(out);
    }
}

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
