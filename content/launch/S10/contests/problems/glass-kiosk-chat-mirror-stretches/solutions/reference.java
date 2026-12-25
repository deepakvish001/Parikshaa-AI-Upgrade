import java.io.*;
import java.util.*;

public class Main {
    static char flipped(char c) {
        if (c == 'b') return 'd';
        if (c == 'd') return 'b';
        if (c == 'p') return 'q';
        if (c == 'q') return 'p';
        if (c == 'i' || c == 'l' || c == 'o' || c == 'v' || c == 'w' || c == 'x') return c;
        return '#';
    }

    static long countMirror(String s) {
        int n = s.length();
        char[] a = s.toCharArray();
        char[] flip = new char[n];
        for (int i = 0; i < n; i++) flip[i] = flipped(a[i]);
        long total = 0;
        for (int even = 0; even < 2; even++) {
            int[] radius = new int[n];
            int left = 0, right = -1;
            for (int i = 0; i < n; i++) {
                if (even == 0 && flip[i] != a[i]) continue;
                int k = 1 - even;
                if (i <= right) k = Math.max(k, Math.min(radius[left + right - i + even], right - i + 1));
                while (i + k < n && i - k - even >= 0 && flip[i + k] == a[i - k - even]) k++;
                radius[i] = k;
                total += k;  // viz: centre
                if (i + k - 1 > right) {
                    left = i - k + 1 - even;
                    right = i + k - 1;
                }
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(countMirror(in.next()));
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
