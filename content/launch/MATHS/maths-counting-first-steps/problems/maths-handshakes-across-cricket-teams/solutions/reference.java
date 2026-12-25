import java.io.*;
import java.util.*;

public class Main {
    // size holds the team sizes, u is the number of umpires. Return the number of handshakes.
    static long handshakes(int[] size, int u) {
        long total = 0, seen = 0;
        for (int s : size) {
            total += s * seen;  // viz: team
            seen += s;
        }
        return total + u * seen;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), u = in.nextInt();
        int[] size = new int[k];
        for (int i = 0; i < k; i++) size[i] = in.nextInt();
        System.out.println(handshakes(size, u));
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
