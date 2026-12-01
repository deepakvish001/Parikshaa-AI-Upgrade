import java.io.*;
import java.util.*;

// Correct answers, but too slow: every window is walked again from its left end until a loss is
// found. When losses are rare, almost every walk is k steps: about 10^10 steps when n = 2 * 10^5
// and k = 10^5.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), k = Integer.parseInt(st.nextToken());
        st = new StringTokenizer(br.readLine());
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = Long.parseLong(st.nextToken());
        StringBuilder out = new StringBuilder();
        for (int start = 0; start + k <= n; start++) {
            long first = 0;
            for (int j = start; j < start + k; j++) {
                if (a[j] < 0) {
                    first = a[j];
                    break;
                }
            }
            if (start > 0) out.append(' ');
            out.append(first);
        }
        System.out.println(out);
    }
}
