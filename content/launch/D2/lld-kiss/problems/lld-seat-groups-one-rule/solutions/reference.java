import java.io.*;
import java.util.*;

class SeatFinder {
    private final boolean[][] taken;

    SeatFinder(int[] lengths) {
        taken = new boolean[lengths.length][];
        for (int r = 0; r < lengths.length; r++) taken[r] = new boolean[lengths[r]];
    }

    int[] seat(int size) {
        for (int r = 0; r < taken.length; r++) {
            int freeRun = 0;
            for (int s = 0; s < taken[r].length; s++) {
                freeRun = taken[r][s] ? 0 : freeRun + 1;
                if (freeRun == size) {
                    int first = s - size + 1;
                    Arrays.fill(taken[r], first, s + 1, true);
                    return new int[] {r + 1, first + 1, s + 1};
                }
            }
        }
        return new int[0];
    }

    boolean giveBack(int row, int seat) {
        if (row > taken.length || seat > taken[row - 1].length) return false;
        if (!taken[row - 1][seat - 1]) return false;
        taken[row - 1][seat - 1] = false;
        return true;
    }

    int[] freeSeats() {
        int[] free = new int[taken.length];
        for (int r = 0; r < taken.length; r++) for (boolean x : taken[r]) if (!x) free[r]++;
        return free;
    }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        SeatFinder finder = null;
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next();
            if (command.equals("hall")) {
                int[] lengths = new int[in.nextInt()];
                for (int r = 0; r < lengths.length; r++) lengths[r] = in.nextInt();
                finder = new SeatFinder(lengths);
                Arrays.fill(lengths, 0);
            } else if (command.equals("back")) {
                out.append(finder.giveBack(in.nextInt(), in.nextInt()) ? "freed" : "refused").append('\n');
            } else {
                int[] answer = command.equals("seat") ? finder.seat(in.nextInt()) : finder.freeSeats();
                StringJoiner list = new StringJoiner(" ").setEmptyValue("-");
                for (int x : answer) list.add("" + x);
                out.append(list).append('\n');
                Arrays.fill(answer, 0);
            }
        }
        System.out.print(out);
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
