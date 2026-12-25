import java.io.*;
import java.util.*;

public class Main {
    static long wheelReadings(String s) {
        int n = s.length();
        int m = 4 * n + 1;
        char[] t = new char[m];
        for (int i = 0; i < m; i++) t[i] = i % 2 == 0 ? '#' : s.charAt((i / 2) % n);
        int[] d = new int[m];
        int left = 0, right = -1;
        for (int i = 0; i < m; i++) {
            int k = i > right ? 0 : Math.min(d[left + right - i], right - i);
            while (i - k - 1 >= 0 && i + k + 1 < m && t[i - k - 1] == t[i + k + 1]) k++;
            d[i] = k;
            if (i + k > right) {
                left = i - k;
                right = i + k;
            }
        }
        long total = 0;
        for (int i = n; i < 3 * n; i++) {
            int length = d[i];
            if (length > n) length = n - (d[i] - n) % 2;
            total += (length + 1) / 2;  // viz: centre
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(wheelReadings(in.next()));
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
