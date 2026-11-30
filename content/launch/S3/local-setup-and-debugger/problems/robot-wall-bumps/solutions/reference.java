import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int rows = nextInt(in), cols = nextInt(in);
        byte[][] g = new byte[rows][];
        int r = 0, c = 0;
        for (int i = 0; i < rows; i++) {
            g[i] = nextWord(in, cols);
            for (int j = 0; j < cols; j++) if (g[i][j] == 'S') { r = i; c = j; }
        }
        int m = nextInt(in);
        byte[] cmds = nextWord(in, m);
        long bumps = 0;
        for (int i = 0; i < m; i++) {
            int dr = 0, dc = 0;
            if (cmds[i] == 'U') dr = -1;
            else if (cmds[i] == 'D') dr = 1;
            else if (cmds[i] == 'L') dc = -1;
            else dc = 1;
            int nr = r + dr, nc = c + dc;
            // Java checks array indexes, so a missing edge test would throw at once.
            if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || g[nr][nc] == '#') {
                bumps++;                                                       // viz: bump
            } else {
                r = nr; c = nc;                                                // viz: move
            }
        }
        System.out.println((r + 1) + " " + (c + 1) + " " + bumps);            // viz: done
    }

    private static int nextInt(DataInputStream in) throws IOException {
        int ch = in.read();
        while (ch < '0') ch = in.read();
        int x = 0;
        while (ch >= '0') {
            x = x * 10 + (ch - '0');
            ch = in.read();
        }
        return x;
    }

    private static byte[] nextWord(DataInputStream in, int len) throws IOException {
        int ch = in.read();
        while (ch <= ' ') ch = in.read();
        byte[] w = new byte[len];
        for (int i = 0; i < len; i++) {
            w[i] = (byte) ch;
            ch = in.read();
        }
        return w;
    }
}
