import java.io.*;
import java.util.*;

public class Main {
    static long restfulClips(int n, int[] left, int[] right) {
        java.util.Random random = new java.util.Random();
        long[] change = new long[n + 2];
        for (int i = 0; i < left.length; i++) {
            long code = random.nextLong();
            change[left[i]] ^= code;
            change[right[i] + 1] ^= code;
        }
        long[] pictures = new long[n + 1];
        long on = 0;
        for (int t = 1; t <= n; t++) {
            on ^= change[t];
            pictures[t] = pictures[t - 1] ^ on;  // viz: minute
        }
        java.util.Arrays.sort(pictures);
        long total = 0, run = 0;
        for (int i = 0; i <= n; i++) {
            run = i > 0 && pictures[i] == pictures[i - 1] ? run + 1 : 0;
            total += run;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] left = new int[m], right = new int[m];
        for (int i = 0; i < m; i++) {
            left[i] = in.nextInt();
            right[i] = in.nextInt();
        }
        System.out.println(restfulClips(n, left, right));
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
