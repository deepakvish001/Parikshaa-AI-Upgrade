import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the count of neat blocks in int. With 2 * 10^5 bangles there can be about
    // 2 * 10^10 neat blocks, far over 2^31 - 1, and the count wraps around.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        HashMap<Integer, Integer> cnt = new HashMap<>();
        int l = 0;
        int total = 0;
        for (int r = 0; r < n; r++) {
            int x = c[r];
            cnt.merge(x, 1, Integer::sum);
            while (cnt.get(x) > k) {
                cnt.merge(c[l], -1, Integer::sum);
                l++;
            }
            total += r - l + 1;
        }
        System.out.println(total);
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
