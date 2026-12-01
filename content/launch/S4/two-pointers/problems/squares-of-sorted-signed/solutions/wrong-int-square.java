import java.io.*;
import java.util.*;

// Mistake: keeps the changes and their squares in int. Any change above 46340 in size has a
// square above 2^31 - 1, and Java wraps it to a wrong (often negative) number.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] res = new int[n];
        int l = 0, r = n - 1;
        for (int k = n - 1; k >= 0; k--) {
            if (Math.abs(a[l]) > Math.abs(a[r])) {
                res[k] = a[l] * a[l];
                l++;
            } else {
                res[k] = a[r] * a[r];
                r--;
            }
        }
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < n; k++) {
            if (k > 0) out.append(' ');
            out.append(res[k]);
        }
        System.out.println(out);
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
