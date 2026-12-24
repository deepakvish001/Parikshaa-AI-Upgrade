import java.io.*;
import java.util.*;

public class Main {
    static long sharedLetters(String[] bride, String[] groom) {
        int size = 1;
        for (String name : bride) size += name.length();
        int[][] nxt = new int[size][26];
        int[] through = new int[size];
        int used = 1;
        for (String name : bride) {
            int node = 0;
            for (int i = 0; i < name.length(); i++) {
                int c = name.charAt(i) - 'a';
                if (nxt[node][c] == 0) nxt[node][c] = used++;
                node = nxt[node][c];
                through[node]++;
            }
        }
        long total = 0;
        for (String name : groom) {
            int node = 0;
            long points = 0;
            for (int i = 0; i < name.length(); i++) {
                node = nxt[node][name.charAt(i) - 'a'];
                if (node == 0) break;
                points += through[node];
            }
            total += points;  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        String[] bride = new String[n];
        String[] groom = new String[m];
        for (int i = 0; i < n; i++) bride[i] = in.next();
        for (int i = 0; i < m; i++) groom[i] = in.next();
        System.out.println(sharedLetters(bride, groom));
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
