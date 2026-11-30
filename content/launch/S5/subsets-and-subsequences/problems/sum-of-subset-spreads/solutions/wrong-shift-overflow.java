import java.io.*;
import java.util.*;

public class Main {
    // Wrong: 2^i is written as 1L << i and the sum is kept exactly, with % only at the end.
    // Past about 40 items a[i] * 2^i passes 2^63 and wraps, and from i = 64 on Java even
    // shifts by i % 64 (1L << 64 is 1), so the counts themselves are wrong.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = Long.parseLong(st.nextToken());
        Arrays.sort(a);
        long total = 0;
        for (int i = 0; i < n; i++) total += a[i] * ((1L << i) - (1L << (n - 1 - i)));
        long mod = 1000000007L;
        System.out.println(((total % mod) + mod) % mod);
    }
}
