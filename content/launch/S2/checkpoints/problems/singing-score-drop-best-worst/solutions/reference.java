import java.io.*;
import java.util.*;

public class Main {
    static int fairScore(int[] a) {
        int total = 0, low = a[0], high = a[0];
        for (int x : a) {
            total += x;  // viz: add
            if (x < low) low = x;
            if (x > high) high = x;
        }
        return total - low - high;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int[] a = new int[in.nextInt()];
        for (int i = 0; i < a.length; i++) a[i] = in.nextInt();
        System.out.println(fairScore(a));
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
