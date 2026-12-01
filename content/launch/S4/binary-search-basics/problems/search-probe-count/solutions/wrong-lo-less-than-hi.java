import java.io.*;
import java.util.*;

public class Main {
    // Bug: loops while lo < hi, so when one entry is left the loop ends without looking at it, and that last look
    // is missing from the count.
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
            int lo = 0, hi = n - 1, looks = 0;
            while (lo < hi) {
                int mid = lo + (hi - lo) / 2;
                looks++;
                if (a[mid] == x) break;
                if (a[mid] < x) lo = mid + 1;
                else hi = mid - 1;
            }
            out.append(looks).append('\n');
        }
        System.out.print(out);
    }
}
