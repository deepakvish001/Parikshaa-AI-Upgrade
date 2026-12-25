import java.io.*;
import java.util.*;

public class Main {
    static String[] gameResults(int k, String[] words, String[] openings) {
        int cap = 1;
        for (String word : words) cap += word.length();
        int[][] go = new int[cap][6];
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
        int[] left = new int[size], turns = new int[size], queue = new int[size];
        boolean[] wins = new boolean[size];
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
            if (left[u] == 0) {
                turns[u] = 1;
                queue[count++] = u;
            }
        }
        for (int at = 0; at < count; at++) {
            int v = queue[at];
            for (int u : back.get(v)) {
                if (turns[u] != 0) continue;
                if (!wins[v]) {
                    wins[u] = true;
                    turns[u] = turns[v] + 1;  // viz: win
                    queue[count++] = u;
                } else if (--left[u] == 0) {
                    turns[u] = turns[v] + 1;  // viz: lose
                    queue[count++] = u;
                }
            }
        }
        String[] answers = new String[openings.length];
        for (int i = 0; i < openings.length; i++) {
            int u = 0;
            for (int j = 0; j < openings[i].length(); j++) u = go[u][openings[i].charAt(j) - 'a'];
            answers[i] = turns[u] == 0 ? "FOREVER" : (wins[u] ? "WIN " : "LOSE ") + turns[u];
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        String[] words = new String[m];
        String[] openings = new String[q];
        for (int i = 0; i < m; i++) words[i] = in.next();
        for (int i = 0; i < q; i++) openings[i] = in.next();
        System.out.println(String.join("\n", gameResults(k, words, openings)));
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
