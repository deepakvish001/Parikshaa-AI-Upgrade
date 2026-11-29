import java.io.*;
import java.util.*;

public class Main {
    // Bug: the pairing is right, but the sum is an int. 2 times near 2 * 10^9 add up to more than
    // 2^31 - 1, the sum wraps to a negative number, and the maximum comes out wrong.
    public static void main(String[] args) throws IOException {
        StreamTokenizer st = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in), 1 << 16));
        st.nextToken();
        int n = (int) st.nval;
        int[] a = new int[2 * n];
        for (int i = 0; i < 2 * n; i++) {
            st.nextToken();
            a[i] = (int) st.nval;
        }
        Arrays.sort(a);
        int best = Integer.MIN_VALUE;
        for (int i = 0; i < n; i++) best = Math.max(best, a[i] + a[2 * n - 1 - i]);
        System.out.println(best);
    }
}
