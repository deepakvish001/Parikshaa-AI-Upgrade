import java.io.*;
import java.util.*;

public class Main {
    static int smallestBill(int n, int t, int[] price) {
        int top = 0;
        for (int p : price) top += p;
        boolean[] can = new boolean[top + 1];
        can[0] = true;
        for (int p : price) {
            for (int s = top; s >= p; s--)
                if (can[s - p]) can[s] = true;
            // viz: thing
        }
        for (int s = t; s <= top; s++)
            if (can[s]) return s;
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), t = in.nextInt();
        int[] price = new int[n];
        for (int i = 0; i < n; i++) price[i] = in.nextInt();
        System.out.println(smallestBill(n, t, price));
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
