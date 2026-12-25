import java.io.*;
import java.util.*;

public class Main {
    // Return the number of different non-empty pieces of s.
    static int countPieces(String s) {
        int n = s.length();
        int[] child = new int[(n * (n + 1) / 2 + 1) * 26];
        int used = 1;
        for (int start = 0; start < n; start++) {
            int node = 0;
            for (int end = start; end < n; end++) {
                int at = node * 26 + s.charAt(end) - 'a';
                if (child[at] == 0) {
                    child[at] = used++;  // viz: node
                }
                node = child[at];
            }
        }
        return used - 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(countPieces(in.next()));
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
