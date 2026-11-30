import java.io.*;
import java.util.*;

public class Main {
    // Bug: takes the number of columns from row 1, as if every row were as long as the first.
    // When a later row is shorter, rows[i][j] is past its end: ArrayIndexOutOfBoundsException.
    // When a later row is longer, its last items are never printed.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int r = Integer.parseInt(br.readLine().trim());
        int[][] rows = new int[r][];
        for (int i = 0; i < r; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int length = Integer.parseInt(st.nextToken());
            rows[i] = new int[length];
            for (int j = 0; j < length; j++) rows[i][j] = Integer.parseInt(st.nextToken());
        }
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < rows[0].length; j++) {
            for (int i = 0; i < r; i++) {
                if (i > 0) out.append(' ');
                out.append(rows[i][j]);
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}
