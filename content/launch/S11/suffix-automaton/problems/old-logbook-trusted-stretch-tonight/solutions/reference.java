import java.io.*;
import java.util.*;

public class Main {
    static int[] longestTrusted(String s, String t, int k, int[][] queries) {
        int cap = 2 * s.length() + 2, total = 1, last = 0;
        int[] nx = new int[cap * 26], link = new int[cap], len = new int[cap], cnt = new int[cap];
        link[0] = -1;
        for (int i = 0; i < s.length(); i++) {
            int c = s.charAt(i) - 'a', cur = total++, p = last;
            len[cur] = len[last] + 1;
            cnt[cur] = 1;
            while (p >= 0 && nx[p * 26 + c] == 0) { nx[p * 26 + c] = cur; p = link[p]; }
            if (p < 0) link[cur] = 0;
            else {
                int q = nx[p * 26 + c];
                if (len[q] == len[p] + 1) link[cur] = q;
                else {
                    int clone = total++;
                    System.arraycopy(nx, q * 26, nx, clone * 26, 26);
                    link[clone] = link[q];
                    len[clone] = len[p] + 1;
                    while (p >= 0 && nx[p * 26 + c] == q) { nx[p * 26 + c] = clone; p = link[p]; }
                    link[q] = clone;
                    link[cur] = clone;
                }
            }
            last = cur;
        }
        int[] bucket = new int[s.length() + 2], order = new int[total];
        for (int v = 0; v < total; v++) bucket[len[v]]++;
        for (int i = 1; i < bucket.length; i++) bucket[i] += bucket[i - 1];
        for (int v = 0; v < total; v++) order[--bucket[len[v]]] = v;
        for (int i = total - 1; i > 0; i--) cnt[link[order[i]]] += cnt[order[i]];
        int[] good = new int[total];
        for (int i = 1; i < total; i++) {
            int v = order[i];
            good[v] = cnt[v] >= k ? v : good[link[v]];
        }
        int n = t.length(), state = 0, matched = 0;
        int[] best = new int[n], start = new int[n];
        for (int i = 0; i < n; i++) {
            int c = t.charAt(i) - 'a';
            while (state != 0 && nx[state * 26 + c] == 0) { state = link[state]; matched = len[state]; }
            if (nx[state * 26 + c] != 0) { state = nx[state * 26 + c]; matched++; }
            best[i] = good[state] == state ? matched : len[good[state]];  // viz: read
            start[i] = i - best[i] + 1;
        }
        int[][] table = new int[18][];
        table[0] = best;
        for (int level = 1, half = 1; 2 * half <= n; level++, half *= 2) {
            int[] row = table[level - 1];
            table[level] = new int[row.length - half];
            for (int i = 0; i < table[level].length; i++) table[level][i] = Math.max(row[i], row[i + half]);
        }
        int[] answers = new int[queries.length];
        for (int j = 0; j < queries.length; j++) {
            int a = queries[j][0] - 1, r = queries[j][1];
            int lo = a, hi = r;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (start[mid] < a) lo = mid + 1;
                else hi = mid;
            }
            int answer = lo - a;
            if (lo < r) {
                int level = 31 - Integer.numberOfLeadingZeros(r - lo);
                answer = Math.max(answer, Math.max(table[level][lo], table[level][r - (1 << level)]));
            }
            answers[j] = answer;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next(), t = in.next();
        int k = in.nextInt(), q = in.nextInt();
        int[][] queries = new int[q][2];
        for (int j = 0; j < q; j++) {
            queries[j][0] = in.nextInt();
            queries[j][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : longestTrusted(s, t, k, queries)) out.append(x).append('\n');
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
