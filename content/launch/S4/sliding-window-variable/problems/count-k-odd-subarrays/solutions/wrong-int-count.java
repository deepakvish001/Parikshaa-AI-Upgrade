import java.io.*;
import java.util.*;

public class Main {
    // Bug: the right idea, but the stretch counts are int. With 2 * 10^5 deliveries there are about
    // 2 * 10^10 stretches, far over 2^31 - 1, so the count wraps around.
    static int atMost(int[] a, int lim) {
        if (lim < 0) return 0;
        int total = 0;
        int odd = 0, left = 0;
        for (int right = 0; right < a.length; right++) {
            if (a[right] % 2 != 0) odd++;
            while (odd > lim) {
                if (a[left] % 2 != 0) odd--;
                left++;
            }
            total += right - left + 1;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(atMost(a, k) - atMost(a, k - 1));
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
