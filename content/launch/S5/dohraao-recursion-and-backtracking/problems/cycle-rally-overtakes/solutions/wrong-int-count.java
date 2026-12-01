import java.io.*;
import java.util.*;

public class Main {
    static long[] buf;

    // Wrong: the count is an int. With 10^5 riders there can be about 5 * 10^9
    // overtakes, more than 2147483647, so the count wraps around.
    static int sortCount(long[] f, int lo, int hi) {
        if (hi - lo == 1) return 0;
        int mid = (lo + hi) / 2;
        int left = sortCount(f, lo, mid);
        int right = sortCount(f, mid, hi);
        int i = lo, j = mid, k = lo, cross = 0;
        while (i < mid && j < hi) {
            if (f[i] <= f[j]) buf[k++] = f[i++];
            else { buf[k++] = f[j++]; cross += mid - i; }
        }
        while (i < mid) buf[k++] = f[i++];
        while (j < hi) buf[k++] = f[j++];
        for (int t = lo; t < hi; t++) f[t] = buf[t];
        return left + right + cross;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        long g = Long.parseLong(st.nextToken()), dist = Long.parseLong(st.nextToken());
        long[] f = new long[n];
        st = new StringTokenizer(br.readLine());
        for (int k = 0; k < n; k++) f[k] = k * g + dist * Long.parseLong(st.nextToken());
        buf = new long[n];
        System.out.println(sortCount(f, 0, n));
    }
}
