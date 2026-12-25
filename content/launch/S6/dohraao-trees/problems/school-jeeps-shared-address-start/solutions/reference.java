import java.io.*;
import java.util.*;

public class Main {
    static long bestShare(int k, String[] codes) {
        int size = 1;
        for (String c : codes) size += c.length();
        int[][] children = new int[size][26];
        int[] cnt = new int[size];
        int used = 1;
        for (String code : codes) {
            int node = 0;
            for (int i = 0; i < code.length(); i++) {
                int ch = code.charAt(i) - 'a';
                if (children[node][ch] == 0) children[node][ch] = used++;
                node = children[node][ch];
                cnt[node]++;
            }
        }
        long total = 0;
        for (int node = 1; node < used; node++) {
            total += cnt[node] / k;  // viz: node
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        String[] codes = new String[n];
        for (int i = 0; i < n; i++) codes[i] = in.next();
        System.out.println(bestShare(k, codes));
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
