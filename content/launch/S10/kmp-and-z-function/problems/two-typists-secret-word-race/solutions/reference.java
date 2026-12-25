import java.io.*;
import java.util.*;

public class Main {
    static int[][] automaton(String w) {
        int n = w.length();
        int[] pi = new int[n];
        int[][] table = new int[n][26];
        for (int i = 0; i < n; i++) {
            if (i > 0) {
                int j = pi[i - 1];
                while (j > 0 && w.charAt(i) != w.charAt(j)) j = pi[j - 1];
                if (w.charAt(i) == w.charAt(j)) j++;
                pi[i] = j;
                table[i] = table[pi[i - 1]].clone();
            }
            table[i][w.charAt(i) - 'a'] = i + 1;
        }
        return table;
    }

    // Return "Meena L", "Raju L" or "Draw".
    static String raceWinner(String a, String b, String x, String y) {
        int[][] da = automaton(a), db = automaton(b);
        int la = a.length(), lb = b.length();
        int[] ids = new int[la * lb * 2];
        ArrayList<int[]> states = new ArrayList<>();
        states.add(new int[] {0, 0, 0});
        ids[0] = 2;
        ArrayList<ArrayList<Integer>> before = new ArrayList<>();
        for (int k = 0; k < 3; k++) before.add(new ArrayList<>());
        int[] left = new int[2 * (la + lb) + 8];
        for (int head = 0; head < states.size(); head++) {
            int[] s = states.get(head);
            int i = s[0], j = s[1], t = s[2];
            int u = head + 2;
            String keys = t == 0 ? x : y;
            for (int k = 0; k < keys.length(); k++) {
                int c = keys.charAt(k) - 'a';
                int ni = da[i][c], nj = db[j][c], v;
                if (ni == la) v = 0;
                else if (nj == lb) v = 1;
                else {
                    int key = (ni * lb + nj) * 2 + (1 - t);
                    if (ids[key] == 0) {
                        ids[key] = states.size() + 2;
                        states.add(new int[] {ni, nj, 1 - t});
                        before.add(new ArrayList<>());
                    }
                    v = ids[key];
                }
                before.get(v).add(u);
                left[u]++;
            }
        }
        int size = before.size();
        int[] who = new int[size], dist = new int[size], order = new int[size + 2];
        who[0] = 1;
        who[1] = 2;
        order[1] = 1;
        int count = 2;
        for (int h = 0; h < count; h++) {
            int v = order[h];
            for (int u : before.get(v)) {
                if (who[u] != 0) continue;
                int mover = states.get(u - 2)[2] + 1;
                left[u]--;
                if (who[v] == mover || left[u] == 0) {
                    who[u] = who[v];
                    dist[u] = dist[v] + 1;  // viz: solve
                    order[count++] = u;
                }
            }
        }
        if (who[2] == 0) return "Draw";
        return (who[2] == 1 ? "Meena " : "Raju ") + dist[2];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String a = in.next(), b = in.next(), x = in.next(), y = in.next();
        System.out.println(raceWinner(a, b, x, y));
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
