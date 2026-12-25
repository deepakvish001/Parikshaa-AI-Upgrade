import java.io.*;
import java.util.*;

public class Main {
    // Return the box numbers from the front of the line, or null if there is no answer.
    static int[] swapGifts(int n, int m, long k) {
        long M = m;
        if ((k - M) % 2 != 0 || k < M || k > M * (2L * n - 2 * M - 1)) return null;
        long total = (k + M) / 2;
        boolean cross = n == 2 * m && (total - M) % 2 != 0;
        if (cross) total++;
        char[] line = new char[n];
        Arrays.fill(line, '.');
        if (total >= M * M) {
            for (int i = 0; i < m; i++) line[i] = '(';
            long extra = total - M * M;
            for (int i = m - 1; i >= 0; i--) {
                int shift = (int) Math.min(extra, n - 2 * m);
                extra -= shift;
                line[m + i + shift] = ')';  // viz: close
            }
        } else {
            int dot = (total - M) % 2 != 0 ? 1 : 0;
            total -= dot;
            char[] word = new char[2 * m];
            Arrays.fill(word, ')');
            long extra = (M * (2 * M + 1) - total) / 2 - M * (M + 1) / 2;
            for (int i = m; i >= 1; i--) {
                int shift = (int) Math.min(extra, i - 1);
                extra -= shift;
                word[i + shift - 1] = '(';  // viz: open
            }
            for (int i = 0; i < 2 * m; i++) line[i == 0 ? 0 : i + dot] = word[i];
        }
        int[] partner = new int[n];
        int[] stack = new int[n];
        int top = 0;
        for (int i = 0; i < n; i++) {
            partner[i] = i;
            if (line[i] == '(') {
                stack[top++] = i;
            } else if (line[i] == ')') {
                int j = stack[--top];
                partner[i] = j; partner[j] = i;  // viz: pair
            }
        }
        if (cross) {
            for (int p = 0; p + 1 < n; p++) {
                if (line[p] == '(' && line[p + 1] == '(') {
                    int a = partner[p], b = partner[p + 1];
                    partner[p] = b;
                    partner[b] = p;
                    partner[p + 1] = a;
                    partner[a] = p + 1;
                    break;
                }
            }
        }
        for (int i = 0; i < n; i++) partner[i]++;
        return partner;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int m = in.nextInt();
            long k = in.nextLong();
            int[] answer = swapGifts(n, m, k);
            if (answer == null) {
                out.append("-1\n");
                continue;
            }
            for (int i = 0; i < n; i++) out.append(answer[i]).append(i + 1 < n ? ' ' : '\n');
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
