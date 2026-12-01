import java.io.*;
import java.util.*;

public class Main {
    static long[] a, tmp;   // tmp is made once in main; reuse it in every merge

    // Sort a[lo..hi] and return the number of pairs i < j in it with a[i] > 2 * a[j].
    static long sortCount(int lo, int hi) {
        if (lo >= hi) return 0;
        int mid = lo + (hi - lo) / 2;
        long cnt = sortCount(lo, mid) + sortCount(mid + 1, hi);
        int j = mid + 1;
        for (int i = lo; i <= mid; i++) {
            while (j <= hi && a[i] > 2 * a[j]) j++;
            cnt += j - (mid + 1);
        }
        int i = lo, k = lo;
        j = mid + 1;
        while (i <= mid && j <= hi) tmp[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];
        while (i <= mid) tmp[k++] = a[i++];
        while (j <= hi) tmp[k++] = a[j++];
        for (k = lo; k <= hi; k++) a[k] = tmp[k];
        return cnt;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        a = new long[n];
        for (int k = 0; k < n; k++) a[k] = Long.parseLong(st.nextToken());
        tmp = new long[n];
        System.out.println(sortCount(0, n - 1));
    }
}
