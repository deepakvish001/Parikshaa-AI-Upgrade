import java.io.*;
import java.util.*;

// Mistake: the idea "extra = sum(evening) - sum(morning)" is right, but the totals are kept in
// int. Java's += quietly cuts each long down to 32 bits, so the totals wrap around mod 2^32 and
// any code of 2^31 or more comes out wrong.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int sumA = 0, sumB = 0;
        for (int k = 0; k < n; k++) sumA += in.nextLong();
        for (int k = 0; k <= n; k++) sumB += in.nextLong();
        System.out.println(sumB - sumA);
    }
}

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
