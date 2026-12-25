import java.io.*;
import java.util.*;

public class Main {
    static int rows, cols, rowAt, colAt, heading;
    static long calls = 0, callLimit = 0;
    static String[] grid;
    static Set<Integer> cleanedCells = new HashSet<>();
    static final int[] DR = {-1, 0, 1, 0};
    static final int[] DC = {0, 1, 0, -1};

    static void usedCall() {
        if (++calls > callLimit) {
            System.out.println("Too many questions");
            System.exit(0);
        }
    }

    static boolean robotMove() {
        usedCall();
        int a = rowAt + DR[heading], b = colAt + DC[heading];
        if (a < 0 || a >= rows || b < 0 || b >= cols || grid[a].charAt(b) != '.') return false;
        rowAt = a;
        colAt = b;
        return true;
    }

    static void robotTurnLeft() {
        usedCall();
        heading = (heading + 3) % 4;
    }

    static void robotTurnRight() {
        usedCall();
        heading = (heading + 1) % 4;
    }

    static void robotClean() {
        usedCall();
        cleanedCells.add(rowAt * 100 + colAt);
    }

    static Set<Integer> seen = new HashSet<>();

    static void visit(int r, int c, int facing) {
        seen.add(r * 1000 + c);
        robotClean();  // viz: clean
        for (int k = 0; k < 4; k++) {
            int nr = r + DR[facing], nc = c + DC[facing];
            if (!seen.contains(nr * 1000 + nc) && robotMove()) {
                visit(nr, nc, facing);
                robotTurnLeft();
                robotTurnLeft();
                robotMove();
                robotTurnLeft();
                robotTurnLeft();
            }
            robotTurnRight();
            facing = (facing + 1) % 4;
        }
    }

    // Use only robotMove, robotTurnLeft, robotTurnRight and robotClean.
    static void cleanRoom() {
        visit(0, 0, 0);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        rows = in.nextInt();
        cols = in.nextInt();
        rowAt = in.nextInt() - 1;
        colAt = in.nextInt() - 1;
        heading = in.nextInt();
        grid = new String[rows];
        for (int i = 0; i < rows; i++) grid[i] = in.next();
        int homeRow = rowAt, homeCol = colAt, homeFacing = heading;
        callLimit = 20L * rows * cols + 20;
        cleanRoom();
        boolean home = rowAt == homeRow && colAt == homeCol && heading == homeFacing;
        System.out.println(cleanedCells.size() + " " + (home ? "YES" : "NO"));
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
