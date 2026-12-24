import java.io.*;
import java.util.*;

public class Main {
    // Return the total number of letters spoken.
    static long lettersSpoken(int n, String[] codes) {
        java.util.Arrays.sort(codes);
        int[] share = new int[n + 1];
        for (int i = 1; i < n; i++) {
            String a = codes[i - 1];
            String b = codes[i];
            int k = 0;
            while (k < a.length() && k < b.length() && a.charAt(k) == b.charAt(k)) k++;
            share[i] = k;
        }
        long total = 0;
        for (int i = 0; i < n; i++) {
            total += Math.min(codes[i].length(), Math.max(share[i], share[i + 1]) + 1);  // viz: say
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] codes = new String[n];
        for (int i = 0; i < n; i++) codes[i] = in.next();
        System.out.println(lettersSpoken(n, codes));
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
