import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        // Mistake: the sums are kept in int. They pass 2^31 - 1 and wrap, so 2 sums that differ
        // by exactly 2^32 become the same int and the removal is counted as fair.
        int[] odd = new int[n + 1], even = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            int x = in.nextInt();
            odd[i] = odd[i - 1] + (i % 2 == 1 ? x : 0);
            even[i] = even[i - 1] + (i % 2 == 0 ? x : 0);
        }
        int count = 0;
        for (int i = 1; i <= n; i++) {
            int newOdd = odd[i - 1] + (even[n] - even[i]);
            int newEven = even[i - 1] + (odd[n] - odd[i]);
            if (newOdd == newEven) count++;
        }
        System.out.println(count);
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
