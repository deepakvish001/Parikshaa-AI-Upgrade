import java.io.*;
import java.util.*;

public class Main {
    static int shortestCut(int[] a) {
        int n = a.length;
        int left = 0;
        while (left + 1 < n && a[left] <= a[left + 1]) left++;
        if (left == n - 1) return 0;
        int right = n - 1;
        while (a[right - 1] <= a[right]) right--;
        int best = Math.min(n - left - 1, right);
        int j = right;
        for (int i = 0; i <= left; i++) {
            while (j < n && a[j] < a[i]) j++;  // viz: skip
            best = Math.min(best, j - i - 1);  // viz: join
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(shortestCut(a));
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
