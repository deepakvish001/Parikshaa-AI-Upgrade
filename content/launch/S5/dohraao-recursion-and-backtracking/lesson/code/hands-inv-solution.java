import java.util.*;
import java.io.*;

public class Main {
    static int[] a, tmp;

    // Sort a[lo..hi] and return the number of pairs i < j in it with a[i] > a[j].
    static long sortCount(int lo, int hi) {
        if (lo >= hi) return 0;
        int mid = (lo + hi) / 2;
        long count = sortCount(lo, mid) + sortCount(mid + 1, hi);  // leap of faith
        int i = lo, j = mid + 1, k = lo;
        while (i <= mid && j <= hi) {
            if (a[i] <= a[j]) tmp[k++] = a[i++];
            else { count += mid - i + 1; tmp[k++] = a[j++]; }      // a[i..mid] all beat a[j]
        }
        while (i <= mid) tmp[k++] = a[i++];
        while (j <= hi) tmp[k++] = a[j++];
        for (k = lo; k <= hi; k++) a[k] = tmp[k];
        return count;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder all = new StringBuilder();
        String line;
        while ((line = br.readLine()) != null) all.append(line).append(' ');
        StringTokenizer st = new StringTokenizer(all.toString());
        int n = Integer.parseInt(st.nextToken());
        a = new int[n];
        tmp = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(st.nextToken());
        System.out.println(sortCount(0, n - 1));
    }
}
