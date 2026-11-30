import java.io.*;
import java.util.*;

public class Main {
    // Bug: adds the full products and takes the mod only at the end. Each product can be 10^18, so after
    // 10 of them the long passes 2^63 - 1 and wraps around.
    public static void main(String[] args) throws IOException {
        StringTokenizer st = new StringTokenizer(new BufferedReader(new InputStreamReader(System.in)).readLine());
        int n = Integer.parseInt(st.nextToken());
        long x = Long.parseLong(st.nextToken());
        long A = Long.parseLong(st.nextToken());
        long C = Long.parseLong(st.nextToken());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            x = (A * x + C) % 1_000_000_001L;
            a[i] = (int) x;
        }
        long total = 0;
        for (int i = 0; i < n; i++) total += (long) a[i] * a[n - 1 - i];
        System.out.println(total % 1_000_000_007L);
    }
}
