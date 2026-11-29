import java.io.*;
import java.util.*;

public class Main {
    // Wrong: searches from the end (i = n - 1 going down) and stops at the first
    // match it meets, which is the LAST x in the array, not the first.
    static int search(long[] a, int i, long x) {
        if (i < 0) return -1;
        if (a[i] == x) return i;
        return search(a, i - 1, x);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = Long.parseLong(st.nextToken());
        int q = Integer.parseInt(br.readLine().trim());
        st = new StringTokenizer(br.readLine());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            long x = Long.parseLong(st.nextToken());
            out.append(search(a, n - 1, x)).append('\n');
        }
        System.out.print(out);
    }
}
