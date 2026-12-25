import java.io.*;
import java.util.*;

public class Main {
    static String nextTag(String tag, int k, String[] words) {
        int cap = 1;
        for (String word : words) cap += word.length();
        int[][] go = new int[cap][10];
        boolean[] bad = new boolean[cap];
        int size = 1;
        for (String word : words) {
            int u = 0;
            for (int j = 0; j < word.length(); j++) {
                int c = word.charAt(j) - 'a';
                if (go[u][c] == 0) go[u][c] = size++;
                u = go[u][c];
            }
            bad[u] = true;
        }
        int n = tag.length();
        int[] fail = new int[size];
        int[] order = new int[size];
        int tail = 1;
        for (int at = 0; at < tail; at++) {
            int u = order[at];
            if (u != 0) bad[u] |= bad[fail[u]];
            for (int c = 0; c < k; c++) {
                int v = go[u][c];
                if (v != 0) {
                    fail[v] = u != 0 ? go[fail[u]][c] : 0;
                    order[tail++] = v;
                } else if (u != 0) {
                    go[u][c] = go[fail[u]][c];
                }
            }
        }
        List<List<Integer>> back = new ArrayList<>();
        for (int u = 0; u < size; u++) back.add(new ArrayList<>());
        int[] left = new int[size], room = new int[size], best = new int[size], ready = new int[size];
        Arrays.fill(room, n);
        int count = 0;
        for (int u = 0; u < size; u++) {
            if (bad[u]) continue;
            for (int c = 0; c < k; c++) {
                int v = go[u][c];
                if (!bad[v]) {
                    left[u]++;
                    back.get(v).add(u);
                }
            }
            if (left[u] == 0) ready[count++] = u;
        }
        for (int at = 0; at < count; at++) {
            int v = ready[at];
            room[v] = best[v];
            for (int u : back.get(v)) {
                best[u] = Math.max(best[u], room[v] + 1);
                if (--left[u] == 0) ready[count++] = u;
            }
        }
        int[] seen = new int[n + 1];
        int length = 1;
        for (int i = 0; i < n; i++) {
            int v = go[seen[length - 1]][tag.charAt(i) - 'a'];
            if (bad[v]) break;
            seen[length++] = v;  // viz: walk
        }
        for (int i = Math.min(length, n) - 1; i >= 0; i--) {
            int rest = n - i - 1;
            for (int c = tag.charAt(i) - 'a' + 1; c < k; c++) {
                int u = go[seen[i]][c];
                if (!bad[u] && room[u] >= rest) {
                    StringBuilder out = new StringBuilder(tag.substring(0, i)).append((char) ('a' + c));  // viz: change
                    while (rest > 0) {
                        rest--;
                        for (int d = 0; d < k; d++) {
                            int v = go[u][d];
                            if (!bad[v] && room[v] >= rest) {
                                u = v;
                                out.append((char) ('a' + d));  // viz: fill
                                break;
                            }
                        }
                    }
                    return out.toString();
                }
            }
        }
        return "NONE";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), m = in.nextInt();
        String tag = in.next();
        String[] words = new String[m];
        for (int i = 0; i < m; i++) words[i] = in.next();
        System.out.println(nextTag(tag, k, words));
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
