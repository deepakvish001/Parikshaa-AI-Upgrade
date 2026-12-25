import java.io.*;
import java.util.*;

public class Main {
    static int fewestRepaints(String s, int[] k) {
        int n = s.length();
        boolean even = false, odd = false, full = false;
        for (int x : k) {
            if (x == n) full = true;
            else if (x % 2 == 0) even = true;
            else if (x >= 3) odd = true;
        }
        int[][] groups = new int[n][26];
        for (int i = 0; i < n; i++) {
            int key;
            if (even || (odd && full && n % 2 == 0)) key = 0;
            else if (odd) key = i % 2;
            else if (full) key = Math.min(i, n - 1 - i);
            else key = i;
            groups[key][s.charAt(i) - 'a']++;  // viz: put
        }
        int answer = 0;
        for (int[] g : groups) {
            int total = 0, most = 0;
            for (int c : g) {
                total += c;
                most = Math.max(most, c);
            }
            answer += total - most;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        String s = in.next();
        int[] k = new int[m];
        for (int i = 0; i < m; i++) k[i] = in.nextInt();
        System.out.println(fewestRepaints(s, k));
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
