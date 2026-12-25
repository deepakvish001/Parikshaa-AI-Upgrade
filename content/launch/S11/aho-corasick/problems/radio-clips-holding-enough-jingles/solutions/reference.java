import java.io.*;
import java.util.*;

public class Main {
    static long countClips(String show, int k, String[] jingles) {
        int cap = 1;
        for (String word : jingles) cap += word.length();
        int[] go = new int[26 * cap];
        int[] shortest = new int[cap];
        int size = 1;
        for (String word : jingles) {
            int u = 0;
            for (int j = 0; j < word.length(); j++) {
                int slot = 26 * u + word.charAt(j) - 'a';
                if (go[slot] == 0) go[slot] = size++;
                u = go[slot];
            }
            shortest[u] = word.length();
        }
        int[] fail = new int[size];
        int[] order = new int[size];
        int tail = 1;
        for (int at = 0; at < tail; at++) {
            int u = order[at];
            for (int c = 0; c < 26; c++) {
                int v = go[26 * u + c];
                if (v != 0) {
                    fail[v] = u != 0 ? go[26 * fail[u] + c] : 0;
                    if (shortest[fail[v]] != 0) shortest[v] = shortest[fail[v]];
                    order[tail++] = v;
                } else if (u != 0) {
                    go[26 * u + c] = go[26 * fail[u] + c];
                }
            }
        }
        int n = show.length();
        int[] first = new int[n + 1];
        Arrays.fill(first, n);
        int u = 0;
        for (int end = 0; end < n; end++) {
            u = go[26 * u + show.charAt(end) - 'a'];
            if (shortest[u] != 0) {
                int start = end - shortest[u] + 1;  // viz: found
                first[start] = Math.min(first[start], end);
            }
        }
        int[] jump = new int[n + 2];
        Arrays.fill(jump, n + 1);
        int best = n;
        for (int l = n - 1; l >= 0; l--) {
            best = Math.min(best, first[l]);
            if (best < n) jump[l] = best + 1;  // viz: jump
        }
        int[] pos = new int[n];
        for (int l = 0; l < n; l++) pos[l] = l;
        for (int left = k; left > 0;) {
            if ((left & 1) != 0)
                for (int l = 0; l < n; l++) pos[l] = jump[pos[l]];
            left >>= 1;
            if (left > 0) {
                int[] twice = new int[n + 2];
                for (int x = 0; x < n + 2; x++) twice[x] = jump[jump[x]];
                jump = twice;
            }
        }
        long total = 0;
        for (int x : pos)
            if (x <= n) total += n - x + 1;
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        String show = in.next();
        String[] jingles = new String[m];
        for (int i = 0; i < m; i++) jingles[i] = in.next();
        System.out.println(countClips(show, k, jingles));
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
