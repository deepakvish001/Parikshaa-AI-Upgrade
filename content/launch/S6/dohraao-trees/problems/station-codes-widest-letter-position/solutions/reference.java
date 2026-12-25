import java.io.*;
import java.util.*;

public class Main {
    static int[] widestPosition(String[] codes) {
        int total = 0;
        for (String c : codes) total += c.length();
        int[][] children = new int[total + 1][26];
        int[] perDepth = new int[total + 1];
        int used = 1;
        for (String code : codes) {
            int node = 0;
            for (int d = 1; d <= code.length(); d++) {
                int ch = code.charAt(d - 1) - 'a';
                if (children[node][ch] == 0) {
                    children[node][ch] = used++;
                    perDepth[d]++;  // viz: grow
                }
                node = children[node][ch];
            }
        }
        int best = 1;
        for (int d = 2; d <= total; d++) {
            if (perDepth[d] > perDepth[best]) best = d;
        }
        return new int[] {best, perDepth[best]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] codes = new String[n];
        for (int i = 0; i < n; i++) codes[i] = in.next();
        int[] answer = widestPosition(codes);
        System.out.println(answer[0] + " " + answer[1]);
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
