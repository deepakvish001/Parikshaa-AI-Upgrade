import java.io.*;
import java.util.*;

// Mistake: makes the board look the same after a half turn only (square (i, j) against
// (n - 1 - i, n - 1 - j)). A board can pass a half turn and still change under a quarter turn.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        char[][] g = new char[n][];
        for (int i = 0; i < n; i++) g[i] = br.readLine().trim().toCharArray();
        long differ = 0;
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                if (g[i][j] != g[n - 1 - i][n - 1 - j]) differ++;
        System.out.println(differ / 2);
    }
}
