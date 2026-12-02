import java.io.*;
import java.util.*;

// Mistake: keeps 1 answer array for the whole input (sized for the largest n) and never clears
// it between test cases. In a later test case the students already have an old answer, look
// "seen", and print that stale value: after 2 3 1 the case 1 2 3 prints 3 3 3, not 1 1 1.
public class Main {
    static int[] ans = new int[100001];

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] p = new int[n + 1];
            for (int i = 1; i <= n; i++) p[i] = in.nextInt();
            for (int i = 1; i <= n; i++) {
                if (ans[i] == 0) {
                    int length = 0, j = i;
                    do {
                        j = p[j];
                        length++;
                    } while (j != i);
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
