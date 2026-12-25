import java.io.*;
import java.util.*;

public class Main {
    static int[] countStarts(String[] names, String[] typed) {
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
        int[] counts = new int[typed.length];
        for (int k = 0; k < typed.length; k++) {
            int node = 0;
            for (int i = 0; i < typed[k].length(); i++) {
                node = nxt[node][typed[k].charAt(i) - 'a'];
                if (node == 0) break;
            }
            counts[k] = node > 0 ? through[node] : 0;  // viz: ask
        }
        return counts;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        String[] names = new String[n];
        String[] typed = new String[q];
        for (int i = 0; i < n; i++) names[i] = in.next();
        for (int i = 0; i < q; i++) typed[i] = in.next();
        StringBuilder out = new StringBuilder();
        for (int x : countStarts(names, typed)) out.append(x).append('\n');
        System.out.print(out);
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
