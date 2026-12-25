import java.io.*;
import java.util.*;

public class Main {
    static int seasonPoints(int[] our, int[] their) {
        int points = 0;
        for (int i = 0; i < our.length; i++) {
            if (our[i] > their[i]) points += 3;  // viz: match
            else if (our[i] == their[i]) points += 1;
        }
        return points;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] our = new int[n], their = new int[n];
        for (int i = 0; i < n; i++) our[i] = in.nextInt();
        for (int i = 0; i < n; i++) their[i] = in.nextInt();
        System.out.println(seasonPoints(our, their));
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
