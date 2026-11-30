import java.io.*;
import java.util.*;

public class Main {
    // Wrong: "a subset must contain something", so the masks start at 1 and the empty subset of
    // each half is left out. Then every subset that lies wholly inside one half is never counted.
    static long[] halfSums(long[] a, int from, int len) {
        long[] sums = new long[(1 << len) - 1];
        for (int mask = 1; mask < (1 << len); mask++) {
            long s = 0;
            for (int j = 0; j < len; j++) if ((mask >> j & 1) == 1) s += a[from + j];
            sums[mask - 1] = s;
        }
        return sums;
    }

    static int bound(long[] arr, long x, boolean strict) {
        int lo = 0, hi = arr.length;
        while (lo < hi) {
            int m = (lo + hi) >>> 1;
            if (arr[m] < x || (strict && arr[m] == x)) lo = m + 1;
            else hi = m;
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        long k = Long.parseLong(st.nextToken());
        long[] a = new long[n];
        st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) a[i] = Long.parseLong(st.nextToken());
        int mid = n / 2;
        long[] left = halfSums(a, 0, mid);
        long[] right = halfSums(a, mid, n - mid);
        Arrays.sort(right);
        long total = 0;
        for (long s : left) total += bound(right, k - s, true) - bound(right, k - s, false);
        System.out.println(total);
    }
}
