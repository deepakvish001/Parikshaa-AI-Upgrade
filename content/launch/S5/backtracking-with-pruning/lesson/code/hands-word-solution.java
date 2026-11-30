import java.util.*;

public class Main {
    static int R, C;
    static char[][] g;
    static String word;

    // Can word[k..] be read starting at cell (r, c)? Mark used cells with '#' and put them back.
    static boolean found(int k, int r, int c) {
        if (r < 0 || r >= R || c < 0 || c >= C) return false;
        if (g[r][c] != word.charAt(k)) return false;
        if (k == word.length() - 1) return true;
        char keep = g[r][c];
        g[r][c] = '#';
        boolean ok = found(k + 1, r + 1, c) || found(k + 1, r - 1, c)
                  || found(k + 1, r, c + 1) || found(k + 1, r, c - 1);
        g[r][c] = keep;
        return ok;
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        R = in.nextInt();
        C = in.nextInt();
        g = new char[R][];
        for (int r = 0; r < R; r++) g[r] = in.next().toCharArray();
        word = in.next();
        boolean ok = false;
        for (int r = 0; r < R && !ok; r++)
            for (int c = 0; c < C && !ok; c++)
                ok = found(0, r, c);
        System.out.println(ok ? "YES" : "NO");
    }
}
