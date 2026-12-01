import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the number of stretches an element owns, (t - p) * (i - t), is computed in int.
    // For an element near the middle of 10^5 days it is about 2.5 * 10^9 and wraps around.
    static final long MOD = 1000000007L;

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        long[] a = new long[n];
        StringTokenizer tk = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) a[i] = Long.parseLong(tk.nextToken());
        long[] sums = new long[2];
        for (int kind = 0; kind < 2; kind++) {
            int[] st = new int[n + 1];
            int top = -1;
            for (int i = 0; i <= n; i++) {
                while (top >= 0 && (i == n || (kind == 0 ? a[st[top]] <= a[i] : a[st[top]] >= a[i]))) {
                    int t = st[top--];
                    int p = top >= 0 ? st[top] : -1;
                    int count = (t - p) * (i - t);
                    sums[kind] = (sums[kind] + a[t] % MOD * (count % MOD)) % MOD;
                }
                st[++top] = i;
            }
        }
        System.out.println(((sums[0] - sums[1]) % MOD + MOD) % MOD);
    }
}
