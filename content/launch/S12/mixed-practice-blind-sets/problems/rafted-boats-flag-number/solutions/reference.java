import java.io.*;
import java.util.*;

public class Main {
    // Return the number of runs whose OR equals their length.
    static long matchingGroups(int[] a) {
        int[][] groups = new int[40][3];
        int[][] fresh = new int[40][3];
        int size = 0;
        long total = 0;
        for (int r = 0; r < a.length; r++) {
            fresh[0][0] = a[r];
            fresh[0][1] = r;
            fresh[0][2] = r;
            int m = 1;
            for (int i = 0; i < size; i++) {
                int value = groups[i][0] | a[r];
                if (fresh[m - 1][0] == value) {
                    fresh[m - 1][1] = groups[i][1];
                } else {
                    fresh[m][0] = value;
                    fresh[m][1] = groups[i][1];
                    fresh[m][2] = groups[i][2];
                    m++;
                }
            }
            int[][] spare = groups;
            groups = fresh;
            fresh = spare;
            size = m;  // viz: end
            for (int i = 0; i < size; i++) {
                int start = r + 1 - groups[i][0];
                if (groups[i][1] <= start && start <= groups[i][2]) total++;  // viz: hit
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(matchingGroups(a));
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
