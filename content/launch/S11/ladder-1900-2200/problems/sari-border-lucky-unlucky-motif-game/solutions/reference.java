import java.io.*;
import java.util.*;

public class Main {
    // kinds[i] is 'L' or 'U' for motifs[i]. Return +t if the first weaver wins in t knots,
    // -t if the second one does, and 0 for a draw.
    static int borderGame(int k, char[] kinds, String[] motifs) {
        int total = 1;
        for (String word : motifs) total += word.length();
        int[][] nxt = new int[total][k];
        boolean[] bad = new boolean[total], good = new boolean[total];
        int states = 1;
        for (int i = 0; i < motifs.length; i++) {
            int u = 0;
            for (char ch : motifs[i].toCharArray()) {
                int c = ch - 'a';
                if (nxt[u][c] == 0) nxt[u][c] = states++;
                u = nxt[u][c];
            }
            if (kinds[i] == 'U') bad[u] = true;
            else good[u] = true;
        }
        int[] fail = new int[states], order = new int[states];
        int tail = 1;
        for (int at = 0; at < tail; at++) {
            int u = order[at];
            for (int c = 0; c < k; c++) {
                int v = nxt[u][c];
                int back = u != 0 ? nxt[fail[u]][c] : 0;
                if (v != 0) {
                    fail[v] = back;
                    bad[v] |= bad[back];
                    good[v] |= good[back];
                    order[tail++] = v;
                } else {
                    nxt[u][c] = back;
                }
            }
        }
        int[] result = new int[states], length = new int[states], left = new int[states];
        int[] queue = new int[states];
        List<List<Integer>> before = new ArrayList<>();
        for (int u = 0; u < states; u++) before.add(new ArrayList<>());
        int end = 0;
        for (int u = 0; u < states; u++) {
            if (bad[u] || good[u]) continue;
            for (int c = 0; c < k; c++) {
                int v = nxt[u][c];
                if (bad[v]) continue;
                if (good[v]) result[u] = 1;
                else {
                    left[u]++;
                    before.get(v).add(u);
                }
            }
            if (result[u] == 1 || left[u] == 0) {
                if (result[u] == 0) result[u] = -1;
                length[u] = 1;
                queue[end++] = u;
            }
        }
        for (int head = 0; head < end; head++) {
            int v = queue[head];  // viz: settle
            for (int u : before.get(v)) {
                if (result[u] != 0) continue;
                if (result[v] == 1) {
                    left[u]--;
                    if (left[u] != 0) continue;
                }
                result[u] = -result[v];
                length[u] = length[v] + 1;
                queue[end++] = u;
            }
        }
        return result[0] * length[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        int m = in.nextInt();
        char[] kinds = new char[m];
        String[] motifs = new String[m];
        for (int i = 0; i < m; i++) {
            kinds[i] = in.next().charAt(0);
            motifs[i] = in.next();
        }
        int t = borderGame(k, kinds, motifs);
        if (t == 0) System.out.println("DRAW");
        else System.out.println((t > 0 ? "FIRST " : "SECOND ") + Math.abs(t));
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
