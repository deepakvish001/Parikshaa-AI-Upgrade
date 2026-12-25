import java.io.*;
import java.util.*;

public class Main {
    static int fewestChanges(int k, int[] a) {
        int n = a.length, changes = 0;
        int[] ends = new int[n];
        for (int route = 0; route < k; route++) {
            int last = 0;
            for (int i = route; i < n; i += k) {
                if (a[i] >= last) last = a[i];
                else changes++;
            }
        }
        return changes;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(fewestChanges(k, a));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
