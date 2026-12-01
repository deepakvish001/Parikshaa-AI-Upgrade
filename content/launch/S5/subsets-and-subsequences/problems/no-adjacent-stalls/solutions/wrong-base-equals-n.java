import java.io.*;
import java.util.*;

public class Main {
    static int n;
    static long[] a, suffixSum;

    // Wrong: the base case is i == n and suffixSum has n + 1 entries. A pick at the last stall
    // jumps to i = n + 1, which is past both, so suffixSum[n + 1] throws an exception.
    static long countWays(int i, long need) {
        if (need > suffixSum[i]) return 0;
        if (i == n) return need <= 0 ? 1 : 0;
        return countWays(i + 1, need) + countWays(i + 2, need - a[i]);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        n = Integer.parseInt(st.nextToken());
        long s = Long.parseLong(st.nextToken());
        a = new long[n];
        st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) a[i] = Long.parseLong(st.nextToken());
        suffixSum = new long[n + 1];
        for (int i = n - 1; i >= 0; i--) suffixSum[i] = suffixSum[i + 1] + a[i];
        System.out.println(countWays(0, s));
    }
}
