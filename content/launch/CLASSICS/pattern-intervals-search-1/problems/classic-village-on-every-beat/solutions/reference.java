import java.io.*;
import java.util.*;

public class Main {
    // lists[i] is the sorted list of postman i. Return the smallest code in all lists, or -1.
    static int commonVillage(int r, int c, int[][] lists) {
        int[] at = new int[r];
        for (int x : lists[0]) {
            boolean everywhere = true;
            for (int i = 1; i < r; i++) {
                int[] row = lists[i];
                while (at[i] < c && row[at[i]] < x) at[i]++;
                if (at[i] == c) return -1;
                if (row[at[i]] != x) {
                    everywhere = false;
                    break;
                }
            }
            if (everywhere) {  // viz: try
                return x;  // viz: done
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt();
        int c = in.nextInt();
        int[][] lists = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++) lists[i][j] = in.nextInt();
        System.out.println(commonVillage(r, c, lists));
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
