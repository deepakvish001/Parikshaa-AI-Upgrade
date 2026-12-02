import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), L = in.nextInt();
        String[] codes = new String[n];
        for (int i = 0; i < n; i++) codes[i] = in.next();
        // 2 codes differ in exactly 1 place p exactly when they match after place p is hidden and
        // they are not equal. Equal codes match with any place hidden, so they are counted L times.
        long total = 0;
        for (int p = 0; p < L; p++) {
            HashMap<String, Integer> cnt = new HashMap<>();
            for (String c : codes) {
                char[] k = c.toCharArray();
                k[p] = '*';
                cnt.merge(new String(k), 1, Integer::sum);
            }
            long pairsHere = 0;
            for (int k : cnt.values()) pairsHere += (long) k * (k - 1) / 2;
            total += pairsHere;  // viz: hide
        }
        HashMap<String, Integer> same = new HashMap<>();
        for (String c : codes) same.merge(c, 1, Integer::sum);
        long eqpairs = 0;
        for (int k : same.values()) eqpairs += (long) k * (k - 1) / 2;
        long ans = total - (long) L * eqpairs;  // viz: dups
        System.out.println(ans);  // viz: answer
    }
}

// Reads numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
