import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the answer in int. A string like abcabc... has about n^2 / 6 tied stretches,
    // over 6 * 10^9 for n = 2 * 10^5, so the count wraps around.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String s = in.next();
        long W = 2L * n + 1;
        HashMap<Long, Integer> seen = new HashMap<>();
        seen.put(0L, 1);
        long ca = 0, cb = 0, cc = 0;
        int ans = 0;
        for (int i = 0; i < n; i++) {
            char ch = s.charAt(i);
            if (ch == 'a') ca++;
            else if (ch == 'b') cb++;
            else cc++;
            long key = (ca - cb) * W + (cb - cc);
            int before = seen.getOrDefault(key, 0);
            ans += before;
            seen.put(key, before + 1);
        }
        System.out.println(ans);
    }
}

// Reads tokens fast. You only call in.nextInt() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
