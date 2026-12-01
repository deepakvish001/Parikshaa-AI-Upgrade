import java.io.*;
import java.util.*;

public class Main {
    static int[] countTiles(String w) {
        int[] cnt = new int[26];
        for (int i = 0; i < w.length(); i++) cnt[w.charAt(i) - 'a']++;
        return cnt;
    }

    static String signatureOf(int[] cnt) {
        StringBuilder s = new StringBuilder();
        for (int ch = 0; ch < 26; ch++)
            if (cnt[ch] > 0) s.append((char) ('a' + ch)).append(cnt[ch]);
        return s.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        String t = in.next();
        String[] teamA = new String[n], teamB = new String[m];
        for (int i = 0; i < n; i++) teamA[i] = in.next();
        for (int j = 0; j < m; j++) teamB[j] = in.next();
        int[] tcount = countTiles(t);
        HashMap<String, Integer> group = new HashMap<>();
        for (String b : teamB) group.merge(signatureOf(countTiles(b)), 1, Integer::sum);
        int ans = 0;   // Mistake: up to 10^10 pairs do not fit in an int
        for (String a : teamA) {
            int[] acount = countTiles(a), need = new int[26];
            boolean ok = true;
            for (int ch = 0; ch < 26; ch++) {
                need[ch] = tcount[ch] - acount[ch];
                if (need[ch] < 0) ok = false;
            }
            if (ok) ans += group.getOrDefault(signatureOf(need), 0);
        }
        System.out.println(ans);
    }
}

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
