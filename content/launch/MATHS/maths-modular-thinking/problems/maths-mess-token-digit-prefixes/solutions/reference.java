import java.io.*;
import java.util.*;

public class Main {
    // Return {lucky moments, counter number}.
    static long[] tokenCounter(String token, long k) {
        long rest = 0, lucky = 0;
        for (int i = 0; i < token.length(); i++) {
            rest = (rest * 10 + (token.charAt(i) - '0')) % k;  // viz: digit
            if (rest == 0) lucky++;
        }
        return new long[] {lucky, rest};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long k = in.nextLong();
        String token = in.next();
        long[] answer = tokenCounter(token, k);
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
