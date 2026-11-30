import java.io.*;
import java.util.*;

public class Main {
    static final long M = 1_000_000_001L;   // values lie in 0..10^9
    static final long P = 1_000_000_007L;   // the answer is taken mod P

    // A deliberate primitive choice: int[] stores 5 * 10^6 values in 20 MB.
    // ArrayList<Integer> would box each value (about 16 bytes per Integer plus a reference)
    // and needs over 100 MB, which is far past the 64 MB limit.
    public static void main(String[] args) throws IOException {
        StringTokenizer st = new StringTokenizer(new BufferedReader(new InputStreamReader(System.in)).readLine());
        int n = Integer.parseInt(st.nextToken());
        long s = Long.parseLong(st.nextToken());
        long A = Long.parseLong(st.nextToken());
        long C = Long.parseLong(st.nextToken());
        int[] a = new int[n];
        long x = s;
        for (int i = 0; i < n; i++) {
            x = (A * x + C) % M;
            a[i] = (int) x;   // viz: gen
        }
        long total = 0;
        for (int i = 0, j = n - 1; i < j; i++, j--) {
            total = (total + 2 * ((long) a[i] * a[j] % P)) % P;   // viz: pair
        }
        if (n % 2 == 1) {
            long mid = a[n / 2];
            total = (total + mid * mid % P) % P;   // viz: middle
        }
        System.out.println(total);
    }
}
