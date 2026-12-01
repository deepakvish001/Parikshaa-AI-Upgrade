import java.io.*;
import java.util.*;

public class Main {
    // Bug: B is read as a long, but the window sum is an int. 3 videos of 10^9 bytes already pass
    // 2147483647; the sum wraps to a negative number, "sum > B" stays false, and the window
    // grows far past the budget.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer("");
        StringBuilder out = new StringBuilder();
        while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        int t = Integer.parseInt(st.nextToken());
        for (int tc = 0; tc < t; tc++) {
            while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
            int n = Integer.parseInt(st.nextToken());
            while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
            long B = Long.parseLong(st.nextToken());
            int[] a = new int[n];
            for (int i = 0; i < n; i++) {
                while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
                a[i] = Integer.parseInt(st.nextToken());
            }
            int left = 0, best = 0, cnt = 0;
            int s = 0;
            for (int right = 0; right < n; right++) {
                s += a[right];
                while (s > B) s -= a[left++];
                int length = right - left + 1;
                if (length > best) {
                    best = length;
                    cnt = 1;
                } else if (length == best && length > 0) {
                    cnt++;
                }
            }
            out.append(best).append(' ').append(cnt).append('\n');
        }
        System.out.print(out);
    }
}
