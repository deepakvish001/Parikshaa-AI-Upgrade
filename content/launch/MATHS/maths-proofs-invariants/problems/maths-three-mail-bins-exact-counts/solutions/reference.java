import java.io.*;
import java.util.*;

public class Main {
    // Return the moves as a string over A, B, C, or "-1".
    static String binMoves(int a, int b, int c, int x, int y, int z) {
        int[] have = {a, b, c};
        int[] change = {x - a, y - b, z - c};
        if (change[0] == 0 && change[1] == 0 && change[2] == 0) return "";
        if (change[0] + change[1] + change[2] != 0 || (change[0] - change[1]) % 3 != 0) return "-1";
        if ((a == 0 ? 1 : 0) + (b == 0 ? 1 : 0) + (c == 0 ? 1 : 0) >= 2) return "-1";
        int total = 0;
        for (int d : change) total = Math.max(total, -d);
        while ((change[0] + total) % 3 != 0) total++;
        int[] owed = new int[3];
        for (int i = 0; i < 3; i++) owed[i] = (change[i] + total) / 3;
        StringBuilder moves = new StringBuilder();
        while (moves.length() < total) {
            for (int i = 0; i < 3; i++) {
                int j = (i + 1) % 3, k = (i + 2) % 3;
                if (owed[i] > 0 && have[j] > 0 && have[k] > 0) {
                    owed[i]--;  // viz: move
                    have[i] += 2;
                    have[j]--;
                    have[k]--;
                    moves.append("ABC".charAt(i));
                    break;
                }
            }
        }
        return moves.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int a = in.nextInt(), b = in.nextInt(), c = in.nextInt();
        int x = in.nextInt(), y = in.nextInt(), z = in.nextInt();
        String moves = binMoves(a, b, c, x, y, z);
        if (moves.equals("-1")) {
            System.out.println(-1);
        } else {
            System.out.println(moves.length());
            if (moves.length() > 0) System.out.println(moves);
        }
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
