import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the total and the running prefix in int. With values near 10^9 they pass
    // 2^31 - 1 after 3 days and wrap around, so the remainders are wrong.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int p = in.nextInt();
        int[] a = new int[n];
        int total = 0;
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            total += a[i];
        }
        int need = Math.floorMod(total, p);
        if (need == 0) {
            System.out.println(0);
            return;
        }
        HashMap<Integer, Integer> last = new HashMap<>();
        last.put(0, 0);
        int pre = 0;
        int best = n;
        for (int j = 1; j <= n; j++) {
            pre += a[j - 1];
            int r = Math.floorMod(pre, p);
            int want = Math.floorMod(r - need, p);
            Integer at = last.get(want);
            if (at != null && j - at < best) best = j - at;
            last.put(r, j);
        }
        System.out.println(best < n ? best : -1);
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
