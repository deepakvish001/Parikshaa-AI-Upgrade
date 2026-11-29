import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int r = (int) in.nval;
        in.nextToken();
        int c = (int) in.nval;                              // rows first, then columns
        // long[r][c] is an array of r row arrays, each of c longs. A sum can pass 2^31, so long, not int.
        long[][] grid = new long[r][c];
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) {
                in.nextToken();
                grid[i][j] = (long) in.nval;                // viz: grid
            }
        }
        long[] rowSum = new long[r];
        long[] colSum = new long[c];
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) {
                rowSum[i] += grid[i][j];
                colSum[j] += grid[i][j];                    // viz: add
            }
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < r; i++) out.append(i > 0 ? " " : "").append(rowSum[i]);
        out.append('\n');
        for (int j = 0; j < c; j++) out.append(j > 0 ? " " : "").append(colSum[j]);
        out.append('\n');                                   // viz: answer
        System.out.print(out);
    }
}
