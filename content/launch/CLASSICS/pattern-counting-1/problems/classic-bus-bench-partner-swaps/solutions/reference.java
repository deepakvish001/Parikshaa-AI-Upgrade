import java.io.*;
import java.util.*;

public class Main {
    static int fewestSwaps(int[] seat) {
        int n = seat.length, swaps = 0;
        int[] where = new int[n + 1];
        for (int i = 0; i < n; i++) where[seat[i]] = i;
        for (int i = 0; i < n; i += 2) {
            int first = seat[i];
            int partner = first % 2 == 1 ? first + 1 : first - 1;
            if (seat[i + 1] != partner) {  // viz: bench
                int other = seat[i + 1], j = where[partner];
                seat[i + 1] = partner;
                seat[j] = other;
                where[partner] = i + 1;
                where[other] = j;
                swaps++;
            }
        }
        return swaps;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int[] seat = new int[2 * m];
        for (int i = 0; i < 2 * m; i++) seat[i] = in.nextInt();
        System.out.println(fewestSwaps(seat));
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
