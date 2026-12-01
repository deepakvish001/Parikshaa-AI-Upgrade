import java.io.*;
import java.util.*;

// Mistake: the sum idea in a 32-bit int. (n + 1) * (n + 2) is about 10^10 for n = 10^5, far past
// 2^31 - 1, so it wraps around before the division by 2, and the difference comes out wrong.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int sum = 0;
        for (int i = 0; i < n; i++) sum += in.nextInt();
        int total = (n + 1) * (n + 2) / 2;
        System.out.println(total - sum);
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
