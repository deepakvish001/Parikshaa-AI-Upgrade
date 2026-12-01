import java.io.*;
import java.util.*;

public class Main {
    // Bug: thinks the repaints of a window are "number of different colours - 1", as if each
    // other colour had only 1 tile. A window like 1 1 4 4 has 2 colours but needs 2 repaints.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        HashMap<Integer, Integer> cnt = new HashMap<>();
        int best = k;
        for (int i = 0; i < n; i++) {
            cnt.merge(a[i], 1, Integer::sum);
            if (i >= k) {
                int c = cnt.get(a[i - k]) - 1;
                if (c == 0) cnt.remove(a[i - k]);
                else cnt.put(a[i - k], c);
            }
            if (i >= k - 1) best = Math.min(best, cnt.size() - 1);
        }
        System.out.println(best);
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
