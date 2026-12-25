import java.io.*;
import java.util.*;

public class Main {
    static long mirrorPieces(String s) {
        char[] flip = new char[128];
        String from = "ilovwxbdpq#", to = "ilovwxdbqp#";
        for (int j = 0; j < from.length(); j++) flip[from.charAt(j)] = to.charAt(j);
        int m = 2 * s.length() + 1;
        char[] t = new char[m];
        for (int i = 0; i < m; i++) t[i] = i % 2 == 0 ? '#' : s.charAt(i / 2);
        int[] d = new int[m];
        int left = 0, right = -1;
        long total = 0;
        for (int i = 0; i < m; i++) {
            d[i] = -1;
            if (flip[t[i]] == t[i]) {
                int k = i > right ? 0 : Math.min(d[left + right - i], right - i);
                while (i - k - 1 >= 0 && i + k + 1 < m && flip[t[i - k - 1]] == t[i + k + 1]) k++;
                d[i] = k;
                if (i + k > right) {
                    left = i - k;
                    right = i + k;
                }
            }
            total += (d[i] + 1) / 2;  // viz: centre
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(mirrorPieces(in.next()));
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
