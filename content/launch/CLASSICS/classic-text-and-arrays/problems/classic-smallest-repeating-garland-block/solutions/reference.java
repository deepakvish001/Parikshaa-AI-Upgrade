import java.io.*;
import java.util.*;

public class Main {
    // Return the shortest block that repeats 2 or more times to make garland, else "NONE".
    static String smallestBlock(String garland) {
        int n = garland.length();
        int[] pi = new int[n];
        for (int i = 1; i < n; i++) {
            int k = pi[i - 1];
            while (k > 0 && garland.charAt(i) != garland.charAt(k)) k = pi[k - 1];
            if (garland.charAt(i) == garland.charAt(k)) k++;
            pi[i] = k;  // viz: fill
        }
        int p = n - pi[n - 1];
        if (p < n && n % p == 0) return garland.substring(0, p);
        return "NONE";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        System.out.println(smallestBlock(s));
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
