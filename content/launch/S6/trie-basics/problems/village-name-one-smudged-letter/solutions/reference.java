import java.io.*;
import java.util.*;

public class Main {
    static int[] countSmudged(String[] names, String[] texts) {
        int size = 1;
        for (String name : names) size += name.length();
        int[][] nxt = new int[size][26];
        int[] through = new int[size];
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
        int[] counts = new int[texts.length];
        for (int k = 0; k < texts.length; k++) {
            String text = texts[k];
            int total = 0, node = 0;
            boolean alive = true;
            for (int i = 0; i < text.length() && alive; i++) {
                for (int c = 0; c < 26; c++) {
                    int child = nxt[node][c];
                    if (child == 0 || c == text.charAt(i) - 'a') continue;
                    for (int j = i + 1; j < text.length() && child != 0; j++) child = nxt[child][text.charAt(j) - 'a'];
                    if (child != 0) total += through[child];
                }
                node = nxt[node][text.charAt(i) - 'a'];
                alive = node != 0;
            }
            if (alive) total += through[node];
            counts[k] = total;  // viz: ask
        }
        return counts;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        String[] names = new String[n];
        String[] texts = new String[q];
        for (int i = 0; i < n; i++) names[i] = in.next();
        for (int i = 0; i < q; i++) texts[i] = in.next();
        StringBuilder out = new StringBuilder();
        for (int x : countSmudged(names, texts)) out.append(x).append('\n');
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
