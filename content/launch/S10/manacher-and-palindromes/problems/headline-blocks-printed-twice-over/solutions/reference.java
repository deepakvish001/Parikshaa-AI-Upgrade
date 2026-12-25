import java.io.*;
import java.util.*;

public class Main {
    static int below(int[] tree, int p) {
        int got = 0;
        for (; p > 0; p &= p - 1) got += tree[p];
        return got;
    }

    static long doubledPieces(String s) {
        int m = 2 * s.length() + 1;
        char[] t = new char[m];
        for (int i = 0; i < m; i++) t[i] = i % 2 == 0 ? '#' : s.charAt(i / 2);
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
        int[] head = new int[2 * m];
        int[] next = new int[m];
        Arrays.fill(head, -1);
        for (int i = 0; i < m; i++) {
            next[i] = head[i + d[i]];
            head[i + d[i]] = i;
        }
        int[] tree = new int[m + 1];
        for (int p = 1; p <= m; p++) tree[p] = p & -p;
        long total = 0;
        int gone = 0;
        for (int gap = 2; gap < m - 1; gap += 2) {
            for (; gone < gap; gone++)
                for (int i = head[gone]; i >= 0; i = next[i])
                    for (int p = i + 1; p <= m; p += p & -p) tree[p]--;
            int half = d[gap] / 2;
            total += below(tree, gap) - below(tree, gap - half);  // viz: gap
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(doubledPieces(in.next()));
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
