import java.io.*;
import java.util.*;

public class Main {
    // Bug: starts with hi = n instead of n - 1 in a lo <= hi search. When the purse covers the costliest player, lo
    // walks up to n, mid becomes n, and a[n] is outside the array: ArrayIndexOutOfBoundsException.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), q = Integer.parseInt(st.nextToken());
        int[] a = new int[n];
        st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(st.nextToken());
        st = new StringTokenizer(br.readLine());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int x = Integer.parseInt(st.nextToken());
            int lo = 0, hi = n, best = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (a[mid] <= x) {
                    best = a[mid];
                    lo = mid + 1;
                } else {
                    hi = mid - 1;
                }
            }
            out.append(best).append('\n');
        }
        System.out.print(out);
    }
}
