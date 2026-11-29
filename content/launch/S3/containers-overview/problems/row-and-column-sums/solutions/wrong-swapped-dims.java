import java.io.*;
import java.util.*;

public class Main {
    // Bug: reads the first number as the column count and the second as the row count.
    // On a square grid nothing changes; on any other grid the cells are cut into the wrong rows.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int c = (int) in.nval;
        in.nextToken();
        int r = (int) in.nval;
        long[][] grid = new long[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++) {
                in.nextToken();
                grid[i][j] = (long) in.nval;
            }
        long[] rowSum = new long[r];
        long[] colSum = new long[c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++) {
                rowSum[i] += grid[i][j];
                colSum[j] += grid[i][j];
            }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < r; i++) out.append(i > 0 ? " " : "").append(rowSum[i]);
        out.append('\n');
        for (int j = 0; j < c; j++) out.append(j > 0 ? " " : "").append(colSum[j]);
        out.append('\n');
        System.out.print(out);
    }
}
