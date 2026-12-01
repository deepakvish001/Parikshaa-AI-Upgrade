import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        // At most n(n-1)/2 = 1999000 swaps for n = 2000: an int is enough.
        int swaps = 0;
        int p = 0;
        int end = n - 1;  // this pass compares the neighbour pairs (0, 1) .. (end - 1, end)
        while (true) {
            p++;
            boolean swapped = false;
            for (int j = 0; j < end; j++) {
                if (a[j] > a[j + 1]) {  // strictly larger: equal neighbours stay where they are
                    int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
                    swaps++;  // viz: swap
                    swapped = true;
                }
            }
            if (!swapped) break;  // viz: pass
            end--;  // the largest of the rest is now at place end
        }
        System.out.println(swaps);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
