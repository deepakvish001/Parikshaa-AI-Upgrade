import java.io.*;
import java.util.*;

public class Main {
    static long standUps(int[] rows, char[] seats) {
        int[] between = {6, 4, 0, 0, 8, 24};
        int[] taken = new int[100001];
        long total = 0;
        for (int i = 0; i < rows.length; i++) {
            int seat = seats[i] - 'A';
            total += Integer.bitCount(taken[rows[i]] & between[seat]);
            taken[rows[i]] |= 1 << seat;  // viz: sit
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int p = in.nextInt();
        int[] rows = new int[p];
        char[] seats = new char[p];
        for (int i = 0; i < p; i++) {
            rows[i] = in.nextInt();
            seats[i] = in.next().charAt(0);
        }
        System.out.println(standUps(rows, seats));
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
