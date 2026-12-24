import java.io.*;
import java.util.*;

public class Main {
    static String oneTape(String a, String b) {
        int n = a.length(), m = b.length();
        int[][] need = new int[n + 1][m + 1];
        for (int j = 0; j <= m; j++) need[n][j] = m - j;
        for (int i = n - 1; i >= 0; i--) {
            need[i][m] = n - i;
            for (int j = m - 1; j >= 0; j--) {
                if (a.charAt(i) == b.charAt(j)) need[i][j] = need[i + 1][j + 1] + 1;
                else need[i][j] = Math.min(need[i + 1][j], need[i][j + 1]) + 1;
            }
        }
        StringBuilder tape = new StringBuilder();
        int i = 0, j = 0;
        while (i < n && j < m) {
            char x = a.charAt(i), y = b.charAt(j), letter;
            if (x == y) letter = x;
            else if (need[i + 1][j] < need[i][j + 1] || (need[i + 1][j] == need[i][j + 1] && x < y)) letter = x;
            else letter = y;
            tape.append(letter);  // viz: take
            if (x == letter) {
                i++;
                if (y == letter) j++;
            } else {
                j++;
            }
        }
        return tape.append(a.substring(i)).append(b.substring(j)).toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String a = in.next();
        String b = in.next();
        System.out.println(oneTape(a, b));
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
