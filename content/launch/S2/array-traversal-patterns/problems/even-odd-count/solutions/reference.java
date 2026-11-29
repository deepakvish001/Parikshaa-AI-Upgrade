import java.io.*;
import java.util.*;

public class Main {
    // A number is even when it leaves remainder 0 after dividing by 2. This is also true for -4 and for 0.
    static int countEven(int[] a) {
        int even = 0;
        for (int i = 0; i < a.length; i++) {
            if (a[i] % 2 == 0) {
                even++;  // viz: even
            }
        }
        return even;
    }

    // Odd means "not even": the remainder is not 0. Never test for == 1 (in C++ and Java, -7 % 2 is -1).
    static int countOdd(int[] a) {
        int odd = 0;
        for (int i = 0; i < a.length; i++) {
            if (a[i] % 2 != 0) {
                odd++;  // viz: odd
            }
        }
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
