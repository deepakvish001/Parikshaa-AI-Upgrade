import java.io.*;
import java.util.*;

public class Main {
    static int[] tagLengths(String[] names) {
        int total = 1;
        for (String name : names) total += name.length();
        int[][] nxt = new int[total][26];
        int[] through = new int[total];
        int used = 1;
        for (String name : names) {
            int node = 0;
            for (int i = 0; i < name.length(); i++) {
                int c = name.charAt(i) - 'a';
                if (nxt[node][c] == 0) nxt[node][c] = used++;
                node = nxt[node][c];
                through[node]++;
            }
        }
        int[] lengths = new int[names.length];
        for (int k = 0; k < names.length; k++) {
            int node = 0, depth = 0;
            for (int i = 0; i < names[k].length(); i++) {
                node = nxt[node][names[k].charAt(i) - 'a'];
                depth++;
                if (through[node] == 1) break;
            }
            lengths[k] = depth;  // viz: tag
        }
        return lengths;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] names = new String[n];
        for (int i = 0; i < n; i++) names[i] = in.next();
        StringBuilder out = new StringBuilder();
        for (int x : tagLengths(names)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
