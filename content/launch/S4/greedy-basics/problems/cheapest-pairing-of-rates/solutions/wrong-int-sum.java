import java.io.*;
import java.util.*;

// Mistake: the right pairing, but the rates, the products and the total are int. One product
// can be 10^12, and the total up to 10^17, far above 2^31 - 1, so the numbers wrap around.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n], b = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) b[i] = in.nextInt();
        Arrays.sort(a);
        Arrays.sort(b);
        int total = 0;
        for (int i = 0; i < n; i++) total += a[i] * b[n - 1 - i];
        System.out.println(total);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
