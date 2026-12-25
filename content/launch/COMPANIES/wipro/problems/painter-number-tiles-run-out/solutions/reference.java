import java.io.*;
import java.util.*;

public class Main {
    // Return the last house that gets its full number, or 0.
    static long lastPainted(long first, long tiles) {
        long house = first, end = 1;
        int digits = 0;
        while (end <= first) { end *= 10; digits++; }  // viz: start
        while (true) {
            long here = end - house;
            long take = Math.min(here, tiles / digits);  // viz: block
            house += take;
            tiles -= take * digits;
            if (take < here) break;
            digits++;
            end *= 10;
        }
        return house > first ? house - 1 : 0;  // viz: stop
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long first = in.nextLong();
        long tiles = in.nextLong();
        System.out.println(lastPainted(first, tiles));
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
