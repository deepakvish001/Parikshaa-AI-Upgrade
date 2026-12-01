import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the number of stretches in an int. With 2 * 10^5 bulbs there are about
    // 2 * 10^10 stretches, so the count passes 2^31 - 1 and wraps around.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int x = in.nextInt();
        HashMap<Integer, Integer> seen = new HashMap<>();
        seen.put(0, 1);
        int pre = 0, ans = 0;
        for (int i = 0; i < n; i++) {
            pre ^= in.nextInt();
            ans += seen.getOrDefault(pre ^ x, 0);
            seen.merge(pre, 1, Integer::sum);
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
