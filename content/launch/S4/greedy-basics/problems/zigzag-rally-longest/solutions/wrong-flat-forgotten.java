import java.io.*;
import java.util.*;

// Starts the count at 2 for every road with 2 or more checkpoints, as if the first step were
// always up or down. A road where every checkpoint has the same height gets 2 instead of 1.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        if (n == 1) {
            System.out.println(1);
            return;
        }
        int count = 2, last = 0;
        for (int i = 1; i < n; i++) {
            if (h[i] == h[i - 1]) continue;
            int s = h[i] > h[i - 1] ? 1 : -1;
            if (last != 0 && s != last) count++;
            last = s;
        }
        System.out.println(count);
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

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
