import java.io.*;
import java.util.*;

public class Main {
    static int[] rainBarrel(int cap, int use, int[] r) {
        int water = 0, spilled = 0;
        for (int rain : r) {
            water += rain;  // viz: day
            if (water > cap) {
                spilled += water - cap;
                water = cap;
            }
            water = water > use ? water - use : 0;
        }
        return new int[] {spilled, water};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), cap = in.nextInt(), use = in.nextInt();
        int[] r = new int[n];
        for (int i = 0; i < n; i++) r[i] = in.nextInt();
        int[] answer = rainBarrel(cap, use, r);
        System.out.println(answer[0] + " " + answer[1]);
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
