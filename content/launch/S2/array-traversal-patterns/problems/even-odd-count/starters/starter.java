import java.io.*;
import java.util.*;

public class Main {
    // Return how many numbers in a are even.
    static int countEven(int[] a) {
        int even = 0;
        // TODO: your code here
        return even;
    }

    // Return how many numbers in a are odd.
    static int countOdd(int[] a) {
        int odd = 0;
        // TODO: your code here
        return odd;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(countEven(a) + " " + countOdd(a));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
