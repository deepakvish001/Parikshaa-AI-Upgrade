import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] a = new int[n];
        int mx = 1;
        for (int i = 0; i < n; i++) {
            a[i] = Integer.parseInt(st.nextToken());
            mx = Math.max(mx, a[i]);
        }
        int[] spf = new int[mx + 1];
        for (int i = 2; i <= mx; i++) {
            if (spf[i] != 0) continue;
            for (long j = i; j <= mx; j += i)
                if (spf[(int) j] == 0) spf[(int) j] = i;
        }
        int[] cnt = new int[mx + 1];
        int pairs = 0;   // Bug: up to about 5 * 10^9 pairs, past 2^31 - 1
        for (int i = 0; i < n; i++) {
            int core = 1, y = a[i];
            while (y > 1) {
                int p = spf[y], e = 0;
                while (y % p == 0) {
                    y /= p;
                    e++;
                }
                if (e % 2 == 1) core *= p;
            }
            pairs += cnt[core];
            cnt[core]++;
        }
        System.out.println(pairs);
    }
}
