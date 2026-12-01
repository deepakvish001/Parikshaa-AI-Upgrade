import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];   // jar types, each 1, 2 or 3
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int end1 = 0, end2 = 0;
        for (int i = 0; i < n; i++) {
            if (a[i] == 1) end1++;
            if (a[i] == 2) end2++;
        }
        end2 += end1;   // zone of type 1: 0 .. end1 - 1, type 2: end1 .. end2 - 1, type 3: the rest
        // c[x][y]: how many jars of type x + 1 stand in the zone of type y + 1 (0-based table)
        int[][] c = new int[3][3];
        for (int i = 0; i < n; i++) {
            int zone = i < end1 ? 0 : (i < end2 ? 1 : 2);
            c[a[i] - 1][zone]++;   // viz: count
        }
        int swaps = 0;
        int left = 0;   // misplaced jars that are still left after all the 2-cycles
        for (int x = 0; x < 3; x++) {
            for (int y = x + 1; y < 3; y++) {
                int two = Math.min(c[x][y], c[y][x]);   // jar pairs that 1 swap sends home together
                swaps += two;
                left += c[x][y] + c[y][x] - 2 * two;   // viz: pair
            }
        }
        // The jars left over form 3-cycles: 3 jars, 2 swaps each.
        swaps += 2 * (left / 3);   // viz: rest
        System.out.println(swaps);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
