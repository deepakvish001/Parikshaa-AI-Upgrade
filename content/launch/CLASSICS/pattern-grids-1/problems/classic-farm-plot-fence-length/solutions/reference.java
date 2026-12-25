import java.io.*;
import java.util.*;

public class Main {
    // Return the total length of fence around the field squares.
    static int fenceLength(int[][] land) {
        int total = 0;
        for (int i = 0; i < land.length; i++) {
            for (int j = 0; j < land[i].length; j++) {
                if (land[i][j] == 0) continue;
                total += 4;  // viz: field
                if (i > 0 && land[i - 1][j] == 1) total -= 2;
                if (j > 0 && land[i][j - 1] == 1) total -= 2;
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int rows = in.nextInt(), cols = in.nextInt();
        int[][] land = new int[rows][cols];
        for (int i = 0; i < rows; i++)
            for (int j = 0; j < cols; j++) land[i][j] = in.nextInt();
        System.out.println(fenceLength(land));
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
