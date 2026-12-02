import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        // bal = (Ramu's kilos) - (Shamu's kilos) over sacks 1..i; it can reach 10^14 in size: long.
        // Sacks l..r are fair exactly when bal after r equals bal after l - 1.
        HashMap<Long, Integer> seen = new HashMap<>();
        seen.put(0L, 1);
        long bal = 0;
        long ans = 0;  // viz: start
        for (int i = 1; i <= n; i++) {
            long x = in.nextLong();
            bal += (i % 2 == 1) ? x : -x;
            int before = seen.getOrDefault(bal, 0);
            ans += before;
            seen.put(bal, before + 1);  // viz: add
        }
        System.out.println(ans);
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
