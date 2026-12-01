import java.io.*;
import java.util.*;

public class Main {
    // For each start, walks the ends from the far right and stops at the first one that is high
    // enough: correct, but on a strictly falling trek no end is ever found, so it is O(n^2).
    static int widestClimb(int[] a) {
        int n = a.length, best = 0;
        for (int i = 0; i < n; i++) {
            for (int j = n - 1; j > i + best; j--) {
                if (a[i] <= a[j]) {
                    best = j - i;
                    break;
                }
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = in.nextInt();
            out.append(widestClimb(a)).append('\n');
        }
        System.out.print(out);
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
