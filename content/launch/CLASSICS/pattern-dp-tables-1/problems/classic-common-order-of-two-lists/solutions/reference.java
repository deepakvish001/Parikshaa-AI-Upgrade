import java.io.*;
import java.util.*;

public class Main {
    static int sharedStops(int[] a, int[] b) {
        int[] where = new int[1000001];
        for (int j = 0; j < b.length; j++) where[b[j]] = j + 1;
        int[] ends = new int[a.length];
        int length = 0;
        for (int x : a) {
            int p = where[x];
            if (p == 0) continue;
            int low = 0, high = length;
            while (low < high) {
                int middle = (low + high) / 2;
                if (ends[middle] < p) low = middle + 1; else high = middle;
            }
            ends[low] = p;  // viz: stop
            if (low == length) length++;
        }
        return length;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] a = new int[n];
        int[] b = new int[m];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int j = 0; j < m; j++) b[j] = in.nextInt();
        System.out.println(sharedStops(a, b));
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
