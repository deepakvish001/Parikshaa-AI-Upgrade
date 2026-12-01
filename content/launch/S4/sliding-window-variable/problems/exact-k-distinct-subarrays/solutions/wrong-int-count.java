import java.io.*;
import java.util.*;

public class Main {
    // Bug: the right idea, but the block counts are int. With 2 * 10^5 entries there are about
    // 2 * 10^10 blocks, far over 2^31 - 1, so the count wraps around and prints a wrong number.
    static int atMost(int[] a, int lim) {
        HashMap<Integer, Integer> cnt = new HashMap<>();
        int total = 0;
        int left = 0;
        for (int right = 0; right < a.length; right++) {
            cnt.merge(a[right], 1, Integer::sum);
            while (cnt.size() > lim) {
                if (cnt.merge(a[left], -1, Integer::sum) == 0) cnt.remove(a[left]);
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
