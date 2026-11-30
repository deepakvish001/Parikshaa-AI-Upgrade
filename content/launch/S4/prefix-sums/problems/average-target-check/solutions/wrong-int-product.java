import java.io.*;
import java.util.*;

public class Main {
    // Bug: the totals are long, but k and the length are int, so k * len is worked out in int.
    // For k = 10^9 and 3 days the product 3 * 10^9 wraps to a negative number, and the
    // comparison says YES although the average is below k.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), q = Integer.parseInt(st.nextToken());
        long[] pre = new long[n + 1];
        st = new StringTokenizer(br.readLine());
        for (int i = 1; i <= n; i++) pre[i] = pre[i - 1] + Long.parseLong(st.nextToken());
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            st = new StringTokenizer(br.readLine());
            int l = Integer.parseInt(st.nextToken()), r = Integer.parseInt(st.nextToken());
            int k = Integer.parseInt(st.nextToken());
            int len = r - l + 1;
            long total = pre[r] - pre[l - 1];
            out.append(total >= k * len ? "YES\n" : "NO\n");
        }
        System.out.print(out);
    }
}
