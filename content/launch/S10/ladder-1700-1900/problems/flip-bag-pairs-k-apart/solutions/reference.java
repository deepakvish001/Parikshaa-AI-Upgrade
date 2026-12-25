import java.io.*;
import java.util.*;

public class Main {
    static long minCost(int n, int k, String belt, int[] c) {
        boolean[] seen = new boolean[n];
        long total = 0;
        for (int start = 0; start < n; start++) {
            if (seen[start]) continue;
            int place = start, press = 0;
            long on = 0, off = 0;
            while (!seen[place]) {
                seen[place] = true;
                if (belt.charAt(place) == 'D') press ^= 1;
                if (press == 1) on += c[place];  // viz: press
                else off += c[place];  // viz: leave
                place = (place + k) % n;
            }
            if (press == 1) return -1;
            total += Math.min(on, off);
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        String belt = in.next();
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        System.out.println(minCost(n, k, belt, c));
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
