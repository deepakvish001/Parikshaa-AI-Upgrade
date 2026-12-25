import java.io.*;
import java.util.*;

public class Main {
    static final int MOD = 1000000007;

    static int twoWayRows(int n, String[] words) {
        int[][] kids = new int[42][3];
        boolean[] ends = new boolean[42], inner = new boolean[42];
        int nodes = 1;
        for (String word : words) {
            int at = 0;
            for (char ch : word.toCharArray()) {
                int c = ch - 'a';
                if (kids[at][c] == 0) kids[at][c] = nodes++;
                inner[at] = true;
                at = kids[at][c];
            }
            ends[at] = true;
        }
        char[] start = new char[nodes];
        start[0] = 1;
        Map<String, Integer> number = new HashMap<>();
        List<String> states = new ArrayList<>();
        states.add(new String(start));
        number.put(states.get(0), 0);
        List<int[]> go = new ArrayList<>();
        for (int s = 0; s < states.size(); s++) {
            String state = states.get(s);
            go.add(new int[] {-1, -1, -1});  // viz: state
            for (int c = 0; c < 3; c++) {
                char[] fresh = new char[nodes];
                boolean alive = false;
                for (int node = 0; node < nodes; node++) {
                    int ways = state.charAt(node), to = kids[node][c];
                    if (ways == 0 || to == 0) continue;
                    if (ends[to]) fresh[0] = (char) Math.min(2, fresh[0] + ways);
                    if (inner[to]) fresh[to] = (char) ways;
                    alive = alive || fresh[0] > 0 || fresh[to] > 0;
                }
                if (!alive) continue;
                String key = new String(fresh);
                Integer id = number.get(key);
                if (id == null) {
                    id = states.size();
                    number.put(key, id);
                    states.add(key);
                }
                go.get(s)[c] = id;
            }
        }
        int total = states.size();
        int[] rows = new int[total];
        rows[0] = 1;
        for (int step = 0; step < n; step++) {
            int[] after = new int[total];
            for (int s = 0; s < total; s++) {
                if (rows[s] == 0) continue;
                for (int t : go.get(s)) if (t >= 0) after[t] = (after[t] + rows[s]) % MOD;
            }
            rows = after;
        }
        int answer = 0;
        for (int s = 0; s < total; s++)
            if (states.get(s).charAt(0) == 2) answer = (answer + rows[s]) % MOD;
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        String[] words = new String[m];
        for (int i = 0; i < m; i++) words[i] = in.next();
        System.out.println(twoWayRows(n, words));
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
