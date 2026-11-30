import java.util.*;

public class Main {
    static int R, C;
    static char[][] g;
    static String word;

    // Can word[k..] be read starting at cell (r, c)? Mark used cells with '#' and put them back.
    static boolean found(int k, int r, int c) {
        // TODO: your code here
        return false;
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
