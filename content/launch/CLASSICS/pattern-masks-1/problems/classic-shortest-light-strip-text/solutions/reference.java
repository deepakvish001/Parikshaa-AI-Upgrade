import java.io.*;
import java.util.*;

public class Main {
    static boolean shorter(String a, String b) {
        if (a.length() != b.length()) return a.length() < b.length();
        return a.compareTo(b) < 0;
    }

    // words are the names. Return the shortest strip that shows them all.
    static String shortestText(String[] words) {
        TreeSet<String> unique = new TreeSet<>(Arrays.asList(words));
        ArrayList<String> names = new ArrayList<>();
        for (String a : unique) {
            boolean inside = false;
            for (String b : unique)
                if (!a.equals(b) && b.contains(a)) inside = true;
            if (!inside) names.add(a);
        }
        int n = names.size();
        String[][] add = new String[n][n];
        for (int a = 0; a < n; a++)
            for (int b = 0; b < n; b++) {
                int k = Math.min(names.get(a).length(), names.get(b).length()) - 1;
                while (k > 0 && !names.get(a).endsWith(names.get(b).substring(0, k))) k--;
                add[a][b] = names.get(b).substring(Math.max(k, 0));
            }
        int full = (1 << n) - 1;
        String[][] dp = new String[1 << n][n];
        for (int i = 0; i < n; i++) dp[1 << i][i] = names.get(i);
        for (int mask = 1; mask < full; mask++) {
            for (int last = 0; last < n; last++) {
                if (dp[mask][last] == null) continue;
                for (int nxt = 0; nxt < n; nxt++) {
                    if ((mask >> nxt & 1) == 0) {
                        String cand = dp[mask][last] + add[last][nxt];
                        String cur = dp[mask | 1 << nxt][nxt];
                        if (cur == null || shorter(cand, cur)) dp[mask | 1 << nxt][nxt] = cand;  // viz: state
                    }
                }
            }
        }
        String best = null;
        for (String s : dp[full])
            if (s != null && (best == null || shorter(s, best))) best = s;
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = in.next();
        System.out.println(shortestText(words));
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
