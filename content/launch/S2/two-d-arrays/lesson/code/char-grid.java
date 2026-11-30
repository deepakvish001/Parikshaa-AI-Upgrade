import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), m = Integer.parseInt(st.nextToken());
        char[][] g = new char[n][];          // each row is m characters
        for (int r = 0; r < n; r++) g[r] = br.readLine().trim().toCharArray();
        // '#' is a wall, '.' is free. Count free cells and the walls on the border.
        int freeCells = 0, borderWalls = 0;
        for (int r = 0; r < n; r++)
            for (int c = 0; c < m; c++) {
                if (g[r][c] == '.') freeCells++;
                boolean border = (r == 0 || r == n - 1 || c == 0 || c == m - 1);
                if (border && g[r][c] == '#') borderWalls++;
            }
        System.out.println("free " + freeCells + ", border walls " + borderWalls);
    }
}
