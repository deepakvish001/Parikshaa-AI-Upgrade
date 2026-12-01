import java.io.*;
import java.util.*;

public class Main {
    // Bug: right idea, but the total is an int. With 10^5 children in rising order the total
    // is 5000050000, over 2^31 - 1, and it wraps around to a wrong number.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] m = new int[n];
        for (int i = 0; i < n; i++) m[i] = in.nextInt();
        int[] left = new int[n], right = new int[n];
        Arrays.fill(left, 1);
        Arrays.fill(right, 1);
        for (int i = 1; i < n; i++) if (m[i] > m[i - 1]) left[i] = left[i - 1] + 1;
        for (int i = n - 2; i >= 0; i--) if (m[i] > m[i + 1]) right[i] = right[i + 1] + 1;
        int total = 0;
        for (int i = 0; i < n; i++) total += Math.max(left[i], right[i]);
        System.out.println(total);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
