import java.io.*;
import java.util.*;

public class Main {
    // Wrong: keeps the weights, W and every sum in int. With values near 10^9 the sum of
    // several consignments passes 2147483647 and wraps to a negative number, which then
    // looks like a load that fits; values above 2147483647 do not even parse.
    static int filled;

    static void listSums(int[] w, int i, int end, int s, int[] out) {
        if (i == end) {
            out[filled++] = s;
            return;
        }
        listSums(w, i + 1, end, s + w[i], out);
        listSums(w, i + 1, end, s, out);
    }

    static int lastAtMost(int[] a, int target) {
        int lo = 0, hi = a.length - 1, ans = -1;
        while (lo <= hi) {
            int m = (lo + hi) >>> 1;
            if (a[m] <= target) {
                ans = m;
                lo = m + 1;
            } else {
                hi = m - 1;
            }
        }
        return ans;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int W = Integer.parseInt(st.nextToken());
        st = new StringTokenizer(br.readLine());
        int[] w = new int[n];
        for (int j = 0; j < n; j++) w[j] = Integer.parseInt(st.nextToken());
        int mid = n / 2;
        int[] first = new int[1 << mid];
        int[] second = new int[1 << (n - mid)];
        filled = 0;
        listSums(w, 0, mid, 0, first);
        filled = 0;
        listSums(w, mid, n, 0, second);
        Arrays.sort(second);
        int best = 0;
        for (int x : first) {
            if (x > W) continue;
            int j = lastAtMost(second, W - x);
            if (j >= 0 && x + second[j] > best) best = x + second[j];
        }
        System.out.println(best);
    }
}
