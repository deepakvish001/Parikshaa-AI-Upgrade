import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the running total and the count in int. Totals pass 2^31 - 1 and wrap, so different
    // totals can look equal, and the count of up to 2 * 10^10 stretches wraps too.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        HashMap<Integer, Integer> seen = new HashMap<>();
        seen.put(0, 1);
        int total = 0, ans = 0;
        for (int i = 0; i < n; i++) {
            total += in.nextInt() - k;
            int before = seen.getOrDefault(total, 0);
            ans += before;
            seen.put(total, before + 1);
        }
        System.out.println(ans);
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
}
