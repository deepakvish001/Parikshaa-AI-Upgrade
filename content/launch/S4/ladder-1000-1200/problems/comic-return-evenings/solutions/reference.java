import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] p = new int[n + 1];
            for (int i = 1; i <= n; i++) p[i] = in.nextInt();  // p[i]: who gets the comic from student i
            int[] ans = new int[n + 1];                         // 0 = not seen yet; it doubles as the "visited" mark
            for (int i = 1; i <= n; i++) {
                if (ans[i] == 0) {
                    int length = 0;  // viz: start
                    int j = i;
                    while (true) {
                        j = p[j];
                        length++;  // viz: walk
                        if (j == i) break;
                    }
                    // every student on this loop gets the same answer
                    j = i;
                    while (ans[j] == 0) {
                        ans[j] = length;
                        j = p[j];
                    }
                }
            }
            for (int i = 1; i <= n; i++) out.append(ans[i]).append(i == n ? '\n' : ' ');
        }
        System.out.print(out);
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
