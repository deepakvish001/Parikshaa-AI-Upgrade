import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the number of pairs in an int. With x = 0 and 2 * 10^5 equal codes the answer is
    // 19999900000, more than 2^31 - 1, so the count wraps around.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int x = in.nextInt();
        HashMap<Integer, Integer> cnt = new HashMap<>(2 * n + 1);
        int pairs = 0;
        for (int i = 0; i < n; i++) {
            int v = in.nextInt();
            pairs += cnt.getOrDefault(v ^ x, 0);
            cnt.merge(v, 1, Integer::sum);
        }
        System.out.println(pairs);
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
