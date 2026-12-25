import java.io.*;
import java.util.*;

public class Main {
    static int[] longestHandover(String s, String partner, int[][] queries) {
        int m = 2 * s.length() + 1;
        int[] u = new int[m], d = new int[m], mate = new int[27];
        Arrays.fill(u, 26);
        Arrays.fill(d, -1);
        mate[26] = 26;
        for (int i = 0; i < 26; i++) mate[i] = partner.charAt(i) - 'a';
        for (int i = 0; i < s.length(); i++) u[2 * i + 1] = s.charAt(i) - 'a';
        int centre = 0, right = 0;
        for (int c = 0; c < m; c++) {
            if (mate[u[c]] == u[c]) {
                int k = c < right ? Math.min(d[2 * centre - c], right - c) : 0;
                while (k < c && c + k + 1 < m && mate[u[c + k + 1]] == u[c - k - 1]) k++;
                d[c] = k;
                if (c + k > right) {
                    centre = c;
                    right = c + k;
                }
            }
            right = Math.max(right, 0);  // viz: centre
        }
        int[][][] tables = new int[2][18][];
        for (int parity = 0; parity < 2; parity++) {
            int size = (m - parity + 1) / 2;
            tables[parity][0] = new int[size];
            for (int i = 0; i < size; i++) tables[parity][0][i] = d[2 * i + parity];
            for (int h = 1; 1 << h <= size; h++) {
                int[] old = tables[parity][h - 1];
                int half = 1 << (h - 1);
                tables[parity][h] = new int[old.length - half];
                for (int i = 0; i < old.length - half; i++) tables[parity][h][i] = Math.max(old[i], old[i + half]);
            }
        }
        int[] answer = new int[queries.length];
        for (int t = 0; t < queries.length; t++) {
            int l = queries[t][0], r = queries[t][1];
            int lo = 2 * l - 2, hi = 2 * r, best = 0;
            for (int parity = 0; parity < 2; parity++) {
                int low = 0, high = (r - l + 1 - parity) / 2;
                while (low <= high) {
                    int mid = (low + high) / 2, length = parity + 2 * mid;
                    boolean works = length == 0;
                    if (!works) {
                        int i = (lo + length - parity) / 2, j = (hi - length - parity) / 2;
                        int h = 31 - Integer.numberOfLeadingZeros(j - i + 1);
                        works = Math.max(tables[parity][h][i], tables[parity][h][j - (1 << h) + 1]) >= length;
                    }
                    if (works) {
                        best = Math.max(best, length);
                        low = mid + 1;
                    } else high = mid - 1;
                }
            }
            answer[t] = best;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        String s = in.next(), partner = in.next();
        int[][] queries = new int[q][2];
        for (int k = 0; k < q; k++) {
            queries[k][0] = in.nextInt();
            queries[k][1] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (int a : longestHandover(s, partner, queries)) text.append(a).append('\n');
        System.out.print(text);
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
