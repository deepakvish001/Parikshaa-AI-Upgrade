import java.io.*;
import java.util.*;

public class Main {
    static int bestJoy(int[][] joy) {
        int a = 0, b = 0, c = 0;
        for (int[] day : joy) {
            int x = day[0] + Math.max(b, c);
            int y = day[1] + Math.max(a, c);
            int z = day[2] + Math.max(a, b);
            a = x; b = y; c = z;  // viz: day
        }
        return Math.max(a, Math.max(b, c));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int[][] joy = new int[in.nextInt()][3];
        for (int[] day : joy) for (int j = 0; j < 3; j++) day[j] = in.nextInt();
        System.out.println(bestJoy(joy));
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
