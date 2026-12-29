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
            boolean[] t = taken[r];
            int n = t.length;
            if (size == 1) {
                for (int s = 0; s < n; s++) {
                    if (!t[s]) {
                        t[s] = true;
                        return new int[] {r + 1, s + 1, s + 1};
                    }
                }
            } else if (size == 2) {
                for (int s = 0; s < n - 1; s++) {
                    if (!t[s] && !t[s + 1]) {
                        t[s] = t[s + 1] = true;
                        return new int[] {r + 1, s + 1, s + 2};
                    }
                }
            } else if (size == 3) {
                for (int s = 1; s < n - 1; s++) {
                    if (!t[s - 1] && !t[s] && !t[s + 1]) {
                        t[s - 1] = t[s] = t[s + 1] = true;
                        return new int[] {r + 1, s, s + 2};
                    }
                }
            } else if (size == 4) {
                for (int s = 0; s < n - 3; s++) {
                    if (!t[s] && !t[s + 1] && !t[s + 2] && !t[s + 3]) {
                        t[s] = t[s + 1] = t[s + 2] = t[s + 3] = true;
                        return new int[] {r + 1, s + 1, s + 4};
                    }
                }
            } else if (size == n) {
                boolean empty = true;
                for (boolean x : t) if (x) empty = false;
                if (empty) {
                    Arrays.fill(t, true);
                    return new int[] {r + 1, 1, n};
                }
            }
        }
        return new int[0]; // TODO
    }

    boolean giveBack(int row, int seat) {
        if (row > taken.length || seat > taken[row - 1].length || !taken[row - 1][seat - 1]) return false;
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
