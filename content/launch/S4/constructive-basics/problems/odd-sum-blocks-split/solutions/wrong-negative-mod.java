import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt();
            int[] odd = new int[n];
            int cnt = 0;
            for (int i = 0; i < n; i++) {
                long x = in.nextLong();
                // BUG: in Java -3 % 2 is -1, so a negative odd entry is treated as even
                if (x % 2 == 1) odd[cnt++] = i + 1;
            }
            if (cnt >= k && (cnt - k) % 2 == 0) {
                out.append("YES\n");
                for (int j = 0; j < k - 1; j++) out.append(odd[j]).append(' ');
                out.append(n).append('\n');
            } else {
                out.append("NO\n");
            }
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

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
